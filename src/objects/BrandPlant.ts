import Phaser from 'phaser';
import type { Stats } from '../game/gameState';

export class BrandPlant extends Phaser.GameObjects.Container {
  private fog: Phaser.GameObjects.Arc;
  private glow: Phaser.GameObjects.Arc;
  private flower: Phaser.GameObjects.Arc;
  private weeds: Phaser.GameObjects.Rectangle;
  private shield: Phaser.GameObjects.Arc;
  private cracks: Phaser.GameObjects.Graphics;
  private roots: Phaser.GameObjects.Graphics;
  constructor(scene: Phaser.Scene, x:number, y:number){
    super(scene,x,y);
    const soil = scene.add.ellipse(0,90,260,80,0x2b1d13,0.9);
    const trunk = scene.add.rectangle(0,20,24,110,0x5b3c21);
    this.flower = scene.add.circle(0,-55,26,0x93c5fd,0.95);
    this.glow = scene.add.circle(0,10,76,0x67e8f9,0.12);
    this.shield = scene.add.circle(0,8,58,0x7dd3fc,0.15).setStrokeStyle(2,0x7dd3fc,0.7).setVisible(false);
    this.weeds = scene.add.rectangle(0,100,280,38,0x3f6212,0.45).setVisible(false);
    this.fog = scene.add.circle(0,0,180,0x94a3b8,0.12);
    this.cracks = scene.add.graphics(); this.cracks.setVisible(false);
    this.roots = scene.add.graphics();
    this.add([this.glow, this.fog, soil, this.roots, trunk, this.shield, this.flower, this.weeds, this.cracks]);
    scene.add.existing(this);
  }
  refresh(stats: Stats){
    this.fog.setAlpha(stats.clarity < 45 ? 0.14 : 0.03);
    this.glow.setAlpha(Phaser.Math.Linear(0.08,0.34,stats.trust/100));
    this.shield.setVisible(stats.trust >= 45);
    this.weeds.setVisible(stats.brandDebt >= 45);
    this.flower.setFillStyle(stats.differentiation >= 35 ? 0xf472b6 : 0x93c5fd, 0.95);
    this.cracks.clear();
    if (stats.brandDebt >= 55){ this.cracks.setVisible(true); this.cracks.lineStyle(2,0xef4444,0.7); this.cracks.beginPath(); this.cracks.moveTo(-35,40); this.cracks.lineTo(-5,75); this.cracks.lineTo(20,30); this.cracks.strokePath(); }
    else this.cracks.setVisible(false);
  }
  animateRoots(strong:boolean){
    this.roots.clear(); this.roots.lineStyle(3,strong?0x22d3ee:0x65a30d,strong?0.9:0.7); this.roots.beginPath();
    this.roots.moveTo(0,70); this.roots.lineTo(-45, strong?155:125); this.roots.moveTo(0,70); this.roots.lineTo(50,strong?150:120); this.roots.strokePath();
  }
  animateShield(strong:boolean){
    this.shield.setVisible(true); this.scene.tweens.add({targets:this.shield, scale: strong?{from:0.5,to:1.15}:{from:1,to:0.8}, yoyo:strong, duration:700});
  }
  bloom(){ this.scene.tweens.add({targets:this.flower, scale:{from:1,to:1.45}, yoyo:true, repeat:1, duration:450}); }
}
