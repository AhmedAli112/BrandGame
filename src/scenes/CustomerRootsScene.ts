import Phaser from 'phaser';
import { rootsPools, strongRootCombos } from '../data/cards';
import { StrategyCard } from '../objects/StrategyCard';
import { gameState } from '../game/gameState';

const order = ['persona','trigger','fear','progress','proof'] as const;

export class CustomerRootsScene extends Phaser.Scene {
  private slots: Record<string, string | null> = { persona:null, trigger:null, fear:null, progress:null, proof:null };
  constructor(){super('CustomerRootsScene');}
  create(){
    this.add.rectangle(640,360,1280,720,0x081321);
    this.add.text(40,24,'Brand Garden',{fontSize:'28px',color:'#e2e8f0'});
    this.add.text(450,26,'Customer Roots · Drag cards into root chain',{fontSize:'18px',color:'#93c5fd'});
    order.forEach((k,i)=>{ const x=170+i*220,y=170; const slot=this.add.rectangle(x,y,190,70,0x0f172a,0.9).setStrokeStyle(2,0x334155).setInteractive({ dropZone: true }); slot.setData('slot',k); this.add.text(x,y,k.toUpperCase(),{fontSize:'14px',color:'#94a3b8'}).setOrigin(0.5); });
    let y=320;
    order.forEach((k)=>{ let x=160; (rootsPools[k] as string[]).forEach((label)=>{ const c = new StrategyCard(this,x,y,label); c.setData('value',label); this.input.setDraggable(c); x+=180; }); y+=72; });
    this.input.on('drag',(_p:unknown,g:Phaser.GameObjects.Container,dx:number,dy:number)=>{g.x=dx;g.y=dy;});
    this.input.on('drop',(_p:unknown,g:Phaser.GameObjects.Container,drop:Phaser.GameObjects.Rectangle)=>{ const slot=drop.getData('slot'); this.slots[slot]=g.getData('value'); g.x=drop.x; g.y=drop.y+30; });
    this.input.on('dragend',(_p:unknown,g:Phaser.GameObjects.Container,d:boolean)=>{ if(!d) this.tweens.add({targets:g,y:g.y+2,duration:80,yoyo:true}); });
    this.input.on('dragstart',(_p:unknown,g:Phaser.GameObjects.Container)=> this.children.bringToTop(g));
    this.input.on('gameobjectover', (_:unknown, obj:Phaser.GameObjects.GameObject)=>{ if(obj instanceof Phaser.GameObjects.Rectangle && obj.getData('slot')) obj.setStrokeStyle(2,0x22d3ee); });
    this.input.on('gameobjectout', (_:unknown, obj:Phaser.GameObjects.GameObject)=>{ if(obj instanceof Phaser.GameObjects.Rectangle && obj.getData('slot')) obj.setStrokeStyle(2,0x334155); });
    this.add.text(50,640,'Complete all 5 slots, then evaluate insight.',{fontSize:'14px',color:'#cbd5e1'});
    const evalBtn = this.add.rectangle(1080,640,170,52,0x0f766e,0.95).setInteractive({useHandCursor:true});
    this.add.text(1080,640,'Evaluate Roots',{fontSize:'16px'}).setOrigin(0.5);
    evalBtn.on('pointerup',()=>this.evaluate());
  }
  private evaluate(){
    const choice = order.map(k=>this.slots[k]||'');
    if(choice.some(v=>!v)){ this.add.text(840,610,'Fill every root slot.',{fontSize:'14px',color:'#fca5a5'}); return; }
    const strong = strongRootCombos.some(c=>c.every((v,i)=>v===choice[i]));
    gameState.applyRoots(strong, choice);
    this.add.text(420,610,strong?'Strong insight: the customer is protecting reputation, not just buying service.':'Weak insight: the cards do not explain a real buying situation.',{fontSize:'14px',color:strong?'#67e8f9':'#fda4af'});
    this.time.delayedCall(900,()=>this.scene.start('GreenhouseScene'));
  }
}
