import Phaser from 'phaser';

export class StrategyCard extends Phaser.GameObjects.Container {
  label: string;
  constructor(scene: Phaser.Scene, x:number, y:number, label:string, w=160, h=48) {
    super(scene, x, y);
    this.label = label;
    const bg = scene.add.rectangle(0,0,w,h,0x16253f,0.95).setStrokeStyle(1,0x7dd3fc,0.5);
    const text = scene.add.text(0,0,label,{fontSize:'13px',color:'#dbeafe',fontFamily:'Arial'}).setOrigin(0.5);
    this.add([bg,text]);
    this.setSize(w,h);
    this.setInteractive(new Phaser.Geom.Rectangle(-w/2,-h/2,w,h), Phaser.Geom.Rectangle.Contains);
    scene.input.setDraggable(this);
    scene.add.existing(this);
  }
}
