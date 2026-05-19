import Phaser from 'phaser';
import { scenarios } from '../data/cards';
import { gameState } from '../game/gameState';

export class ScenarioSelectScene extends Phaser.Scene {
  constructor(){super('ScenarioSelectScene');}
  create(){
    this.add.rectangle(640,360,1280,720,0x02070f);
    this.add.text(60,40,'Brand Garden',{fontSize:'34px',color:'#e2e8f0'});
    this.add.text(460,40,'Choose Seed Scenario',{fontSize:'20px',color:'#93c5fd'});
    scenarios.forEach((s,i)=>{
      const x = 260 + i*360, y=340;
      const card = this.add.rectangle(x,y,290,390,0x0f172a,0.95).setStrokeStyle(2,s.playable?0x22d3ee:0x475569,0.8).setInteractive({useHandCursor:true});
      this.add.text(x,y-120,s.title,{fontSize:'24px',color:'#f8fafc',wordWrap:{width:240}}).setOrigin(0.5);
      this.add.text(x,y-20,s.problem,{fontSize:'16px',color:'#cbd5e1',align:'center',wordWrap:{width:240}}).setOrigin(0.5);
      this.add.text(x,y+130,s.playable?'Play':'Coming Soon',{fontSize:'15px',color:s.playable?'#67e8f9':'#64748b'}).setOrigin(0.5);
      card.on('pointerup',()=>{ if(!s.playable) return; gameState.scenario = s.title; this.scene.start('GreenhouseScene'); });
    });
  }
}
