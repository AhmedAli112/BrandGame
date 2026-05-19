export type Stats = { clarity:number; trust:number; differentiation:number; demand:number; brandDebt:number };
export type Blueprint = { scenario:string; customerInsight:string; promise:string; proofSystem:string };

export const initialStats: Stats = { clarity:20, trust:20, differentiation:20, demand:10, brandDebt:40 };

export class GameState {
  stats: Stats = { ...initialStats };
  scenario = 'Local Service Brand';
  rootsChoice: string[] = [];
  promise = '';
  proofChoice: string[] = [];

  applyRoots(strong:boolean, choice:string[]) {
    this.rootsChoice = choice;
    if (strong) { this.stats.trust += 15; this.stats.clarity += 12; this.stats.brandDebt -= 8; }
    else { this.stats.brandDebt += 10; this.stats.clarity -= 5; }
    this.clamp();
  }
  applyProof(strong:boolean, promise:string, evidence:string[]) {
    this.promise = promise; this.proofChoice = evidence;
    if (strong) { this.stats.trust += 20; this.stats.differentiation += 10; this.stats.brandDebt -= 10; }
    else { this.stats.brandDebt += 12; this.stats.trust -= 8; }
    this.clamp();
  }
  didWin(){ return this.stats.trust >= 55 && this.stats.clarity >= 45 && this.stats.brandDebt <= 35; }
  blueprint(): Blueprint {
    return {
      scenario: this.scenario,
      customerInsight: this.rootsChoice.join(' → '),
      promise: this.promise,
      proofSystem: this.proofChoice.join(', ')
    };
  }
  private clamp(){
    for (const k of Object.keys(this.stats) as (keyof Stats)[]) this.stats[k] = Math.max(0, Math.min(100, this.stats[k]));
  }
}

export const gameState = new GameState();
