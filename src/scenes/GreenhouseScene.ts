import Phaser from 'phaser';
import { BrandPlant } from '../objects/BrandPlant';
import { gameState } from '../game/gameState';

export class GreenhouseScene extends Phaser.Scene {
  private plant!: BrandPlant;
  constructor(){super('GreenhouseScene');}
  create(){
    this.add.rectangle(640,360,1280,720,0x04101d);
    this.add.rectangle(640,360,1100,620,0x0b1220,0.7).setStrokeStyle(2,0x1e3a5f,0.8);
    this.add.text(40,24,'Brand Garden',{fontSize:'30px',color:'#e2e8f0'});
    this.add.text(520,30,`${gameState.scenario} · Greenhouse`,{fontSize:'18px',color:'#bae6fd'});
    this.plant = new BrandPlant(this,640,360); this.plant.refresh(gameState.stats);
    this.drawStats();
    const rootsBtn = this.add.rectangle(420,620,240,54,0x0f766e,0.95).setInteractive({useHandCursor:true});
    this.add.text(420,620,'Play Customer Roots',{fontSize:'18px',color:'#ecfeff'}).setOrigin(0.5);
    const proofBtn = this.add.rectangle(860,620,240,54,0x4338ca,0.95).setInteractive({useHandCursor:true});
    this.add.text(860,620,'Play Proof Shield',{fontSize:'18px',color:'#eef2ff'}).setOrigin(0.5);
    rootsBtn.on('pointerup',()=>this.scene.start('CustomerRootsScene'));
    proofBtn.on('pointerup',()=>this.scene.start('ProofShieldScene'));
    if (gameState.promise) {
      const proceed = this.add.rectangle(1080,620,170,48,0x9333ea,0.95).setInteractive({useHandCursor:true});
      this.add.text(1080,620,'View Result',{fontSize:'16px'}).setOrigin(0.5);
      proceed.on('pointerup',()=>{ if(gameState.didWin()) this.plant.bloom(); this.time.delayedCall(450,()=>this.scene.start('ResultScene')); });
    }
  }
  private drawStats(){
    const keys = [['Clarity',gameState.stats.clarity],['Trust',gameState.stats.trust],['Diff',gameState.stats.differentiation],['Demand',gameState.stats.demand],['Debt',gameState.stats.brandDebt]];
    keys.forEach(([k,v],i)=>{this.add.text(900+i*72,22,`${k}\n${v}`,{fontSize:'14px',color:'#cbd5e1',align:'center'}).setOrigin(0.5,0);});
  }
}
