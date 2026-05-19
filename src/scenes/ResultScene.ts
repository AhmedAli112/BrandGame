import Phaser from 'phaser';
import { gameState } from '../game/gameState';

export class ResultScene extends Phaser.Scene {
  constructor(){super('ResultScene');}
  create(){
    this.add.rectangle(640,360,1280,720,0x050b14);
    const win = gameState.didWin();
    this.add.text(640,74, win ? 'Brand System Improved' : 'Strategy Still Weak', {fontSize:'38px',color:win?'#86efac':'#fda4af'}).setOrigin(0.5);
    const bp = gameState.blueprint();
    const recommendation = win ? 'Recommendation: Expand this strategy into full market activation.' : 'Recommendation: Rebuild customer insight and proof with specific evidence.';
    const text = `Scenario: ${bp.scenario}\nCustomer Insight: ${bp.customerInsight}\nPromise: ${bp.promise}\nProof System: ${bp.proofSystem}\nFinal Stats: Clarity ${gameState.stats.clarity}, Trust ${gameState.stats.trust}, Differentiation ${gameState.stats.differentiation}, Demand ${gameState.stats.demand}, BrandDebt ${gameState.stats.brandDebt}\n${recommendation}`;
    this.add.rectangle(640,350,980,360,0x0f172a,0.9).setStrokeStyle(2,0x334155);
    this.add.text(180,210,text,{fontSize:'20px',color:'#e2e8f0',wordWrap:{width:900}});
    this.add.rectangle(450,630,190,56,0x0f766e,0.95).setInteractive({useHandCursor:true}).on('pointerup',()=>{window.localStorage.removeItem('brand-garden-save'); window.location.reload();});
    this.add.text(450,630,'Play Again',{fontSize:'20px'}).setOrigin(0.5);
    this.add.rectangle(830,630,190,56,0x1d4ed8,0.95).setInteractive({useHandCursor:true}).on('pointerup',()=>navigator.clipboard.writeText(text));
    this.add.text(830,630,'Copy Blueprint',{fontSize:'20px'}).setOrigin(0.5);
  }
}
