import Phaser from 'phaser';
import { evidences, promises, strongProofRules } from '../data/cards';
import { StrategyCard } from '../objects/StrategyCard';
import { gameState } from '../game/gameState';

export class ProofShieldScene extends Phaser.Scene {
  private selectedPromise = '';
  private evidence: string[] = [];
  constructor(){super('ProofShieldScene');}
  create(){
    this.add.rectangle(640,360,1280,720,0x0b1120);
    this.add.text(40,24,'Brand Garden',{fontSize:'28px',color:'#e2e8f0'});
    this.add.text(520,26,'Proof Shield · Choose promise + 3 evidence cards',{fontSize:'18px',color:'#bfdbfe'});
    this.add.text(120,92,'Promise',{fontSize:'16px',color:'#93c5fd'});
    promises.forEach((p,i)=>{ const b=this.add.rectangle(120+i*120,130,110,40,0x1e293b,0.95).setInteractive({useHandCursor:true}); this.add.text(120+i*120,130,p,{fontSize:'14px'}).setOrigin(0.5); b.on('pointerup',()=>{this.selectedPromise=p;});});
    const drop = this.add.rectangle(640,220,640,90,0x111827,0.85).setStrokeStyle(2,0x64748b).setInteractive({ dropZone: true }); drop.setData('slot','proof');
    this.add.text(640,220,'Drop 3 Evidence Cards Here',{fontSize:'16px',color:'#94a3b8'}).setOrigin(0.5);
    let x=120,y=340;
    evidences.forEach((e,i)=>{ const c=new StrategyCard(this,x,y,e,180,46); c.setData('value',e); x+=190; if((i+1)%6===0){x=120;y+=80;} });
    this.input.on('drag',(_p,g:Phaser.GameObjects.Container,dx,dy)=>{g.x=dx;g.y=dy;});
    this.input.on('drop',(_p,g:Phaser.GameObjects.Container,d:Phaser.GameObjects.Rectangle)=>{ if(d.getData('slot')==='proof'&&this.evidence.length<3){const v=g.getData('value'); if(!this.evidence.includes(v)) this.evidence.push(v); g.x = 500 + this.evidence.length*140; g.y=220;}});
    this.add.rectangle(1080,640,180,52,0x4338ca,0.95).setInteractive({useHandCursor:true}).on('pointerup',()=>this.evaluate());
    this.add.text(1080,640,'Validate Proof',{fontSize:'16px'}).setOrigin(0.5);
  }
  private evaluate(){
    if(!this.selectedPromise || this.evidence.length!==3){ this.add.text(810,610,'Pick a promise and exactly 3 evidence cards.',{fontSize:'14px',color:'#fca5a5'}); return; }
    const target = strongProofRules[this.selectedPromise];
    const strong = !!target && target.every(t=>this.evidence.includes(t));
    gameState.applyProof(strong,this.selectedPromise,this.evidence);
    this.add.text(500,610,strong?'Strong proof. The promise is now believable.':'Visuals alone cannot prove this promise.',{fontSize:'14px',color:strong?'#86efac':'#fda4af'});
    this.time.delayedCall(900,()=>this.scene.start('GreenhouseScene'));
  }
}
