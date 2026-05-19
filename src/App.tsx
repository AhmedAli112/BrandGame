import { useEffect, useMemo, useState } from 'react';
import { DndContext, DragEndEvent, useDraggable, useDroppable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { Shield, Coins, Clock3, Sparkles, AlertTriangle } from 'lucide-react';

type Stats = { clarity:number; trust:number; differentiation:number; demand:number; pricing:number; debt:number; budget:number; time:number; insight:number; proof:number; alignment:number };
type Building = 'Business Engine'|'Market Observatory'|'Customer Village'|'Positioning Tower'|'Proof Court'|'Experience Route'|'Identity Studio'|'Activation Hub';
const buildings: Building[] = ['Business Engine','Market Observatory','Customer Village','Positioning Tower','Proof Court','Experience Route','Identity Studio','Activation Hub'];
const scenarios = [
  {name:'Local Service Brand', stats:{clarity:20,trust:15,differentiation:20,demand:10,pricing:10,debt:35,budget:90,time:12,insight:0,proof:0,alignment:50}},
  {name:'Digital Consumer Platform', stats:{clarity:20,trust:20,differentiation:15,demand:20,pricing:10,debt:40,budget:100,time:12,insight:0,proof:0,alignment:50}},
  {name:'B2B Tech / Fintech Brand', stats:{clarity:15,trust:10,differentiation:25,demand:10,pricing:10,debt:30,budget:120,time:14,insight:0,proof:0,alignment:50}},
];
const LS='brandcraft-save-v1';

const clamp=(v:number)=>Math.max(0,Math.min(100,v));
const score=(s:Stats)=>Math.round((s.clarity+s.trust+s.differentiation+s.demand+s.pricing+(100-s.debt))/6);

function StatBar({label,v,danger}:{label:string;v:number;danger?:boolean}){return <div><div className='text-xs mb-1 text-slate-300'>{label} <span className='text-slate-500'>{v}</span></div><div className='h-2 rounded bg-slate-800 overflow-hidden'><motion.div initial={{width:0}} animate={{width:`${clamp(v)}%`}} className={`h-full ${danger?'bg-gradient-to-r from-red-800 to-red-400':'bg-gradient-to-r from-cyan-500 to-violet-500 shadow-[0_0_12px] shadow-cyan-500/60'}`}/></div></div>}
function Card({id,label}:{id:string;label:string}){const {attributes,listeners,setNodeRef,transform}=useDraggable({id});return <div ref={setNodeRef} {...listeners} {...attributes} style={{transform:transform?`translate3d(${transform.x}px,${transform.y}px,0)`:undefined}} className='px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-sm cursor-grab'>{label}</div>}
function Drop({id,label,items}:{id:string;label:string;items:string[]}){const {setNodeRef,isOver}=useDroppable({id});return <div ref={setNodeRef} className={`min-h-24 p-3 rounded-xl border ${isOver?'border-cyan-400 bg-cyan-950/40':'border-slate-700 bg-slate-900/60'}`}><div className='text-xs text-slate-400 mb-2'>{label}</div><div className='space-y-1 text-sm'>{items.map(i=><div key={i}>{i}</div>)}</div></div>}

export function App(){
  const [scenario,setScenario]=useState<number|null>(null);
  const [stats,setStats]=useState<Stats>(scenarios[0].stats as Stats);
  const [levels,setLevels]=useState<Record<Building,number>>(()=>Object.fromEntries(buildings.map((b,i)=>[b,i<3?1:0])) as Record<Building,number>);
  const [turn,setTurn]=useState(1); const [selected,setSelected]=useState<Building|null>(null); const [feedback,setFeedback]=useState('');
  const [report,setReport]=useState<Record<string,string>>({}); const [journey,setJourney]=useState<Record<string,string[]>>({Comparison:[],Purchase:[],Delivery:[],Awareness:[],Aftercare:[],Recovery:[]});
  useEffect(()=>{const raw=localStorage.getItem(LS); if(raw){const s=JSON.parse(raw);setScenario(s.scenario);setStats(s.stats);setLevels(s.levels);setTurn(s.turn);setReport(s.report||{});} },[]);
  useEffect(()=>{if(scenario!==null)localStorage.setItem(LS,JSON.stringify({scenario,stats,levels,turn,report}));},[scenario,stats,levels,turn,report]);
  const strategyScore=useMemo(()=>score(stats),[stats]);
  const gameState= stats.time<=0||stats.budget<=0||stats.debt>=100?'loss':(stats.clarity>=75&&stats.trust>=70&&stats.differentiation>=70&&stats.demand>=60&&stats.debt<=25&&levels['Positioning Tower']>=2&&levels['Proof Court']>=2&&levels['Activation Hub']>=2?'win':'play');

  function pickScenario(i:number){setScenario(i);setStats(scenarios[i].stats as Stats);setTurn(1);setLevels(Object.fromEntries(buildings.map((b,idx)=>[b,idx<3?1:0])) as Record<Building,number>); setReport({});}
  function applyDelta(delta:Partial<Stats>,r?:Record<string,string>){setStats(s=>({...s,...Object.fromEntries(Object.entries(delta).map(([k,v])=>[k,typeof v==='number'?clamp((s as any)[k]+v):v]))})); setTurn(t=>t+1); setStats(s=>({...s,time:s.time-1,budget:s.budget-8})); if(r)setReport(p=>({...p,...r})); if(selected) setLevels(l=>({...l,[selected]:Math.min(3,l[selected]+1)})); if((turn+1)%2===0)setFeedback(['Competitor copies claim','Founder wants logo now','Customer says too expensive','Campaign attention unclear'][Math.floor(Math.random()*4)]);}

  if(scenario===null) return <div className='min-h-screen p-8 flex items-center justify-center'><div className='glass p-8 max-w-4xl w-full'><h1 className='text-4xl font-semibold mb-2'>Brandcraft</h1><p className='text-slate-400 mb-6'>Build the brand. Strengthen the system. Own a clearer position.</p><div className='grid md:grid-cols-3 gap-4'>{scenarios.map((s,i)=><button key={s.name} onClick={()=>pickScenario(i)} className='glass p-4 text-left hover:border-cyan-400 transition'><div className='font-medium'>{s.name}</div></button>)}</div></div></div>

  return <div className='p-4 md:p-6 space-y-4'>
    <header className='glass p-4 flex flex-wrap items-center gap-4 justify-between'><div><h1 className='text-2xl font-semibold'>Brandcraft</h1><p className='text-slate-400 text-sm'>Build the brand. Strengthen the system. Own a clearer position.</p></div><div className='flex gap-4 text-sm'><span>{scenarios[scenario].name}</span><span>Turn {turn}</span><span className='flex items-center gap-1'><Coins size={14}/> {stats.budget}</span><span className='flex items-center gap-1'><Clock3 size={14}/> {stats.time}</span><span className='flex items-center gap-1'><Sparkles size={14}/> {strategyScore}</span></div></header>
    <div className='grid lg:grid-cols-[1fr_300px] gap-4'>
      <main className='glass p-4 relative overflow-hidden'>
        <div className={`absolute inset-0 pointer-events-none ${stats.debt>60?'bg-red-900/20':''} ${stats.clarity<35?'bg-slate-900/30':''}`}></div>
        <div className='grid grid-cols-3 gap-3'>
          {buildings.map((b,idx)=><motion.button whileHover={{scale:1.03}} onClick={()=>setSelected(b)} key={b} className={`text-left p-3 rounded-xl border transition ${levels[b]===0?'bg-slate-900/60 border-slate-800 opacity-50':'bg-slate-800/80 border-cyan-700 shadow-[0_0_18px] shadow-cyan-500/20'}`}>
            <div className='text-xs text-slate-400'>Level {levels[b]}</div><div className='font-medium'>{b}</div><div className='h-1 mt-2 rounded bg-slate-700'><div className='h-full bg-cyan-400 rounded' style={{width:`${levels[b]*33}%`}}/></div></motion.button>)}
          <div className='col-span-3 glass p-4 text-center'><Shield className='mx-auto mb-2 text-cyan-300'/><div className='font-semibold'>Brand Core</div><div className='text-xs text-slate-400'>Trust Shield {stats.trust}</div></div>
        </div>
      </main>
      <aside className='glass p-4 space-y-3'><StatBar label='Clarity' v={stats.clarity}/><StatBar label='Trust' v={stats.trust}/><StatBar label='Differentiation' v={stats.differentiation}/><StatBar label='Demand' v={stats.demand}/><StatBar label='Pricing Power' v={stats.pricing}/><StatBar label='Brand Debt' v={stats.debt} danger/></aside>
    </div>
    <section className='glass p-4'><div className='text-sm mb-3'>Action cards {selected?`for ${selected}`:'— select a building'} </div>
      {selected && <BuildingMiniGame building={selected} onResolve={applyDelta} journey={journey} setJourney={setJourney} />}
    </section>
    {feedback&&<div className='glass p-3 text-sm flex items-center gap-2'><AlertTriangle size={16} className='text-amber-400'/>{feedback}</div>}
    {gameState!=='play'&&<ReportModal state={gameState} report={report} score={strategyScore} onRestart={()=>{localStorage.removeItem(LS); setScenario(null);}}/>}
  </div>
}

function BuildingMiniGame({building,onResolve,journey,setJourney}:{building:Building;onResolve:(d:Partial<Stats>,r?:Record<string,string>)=>void;journey:Record<string,string[]>;setJourney:any}){
  const [selected,setSelected]=useState<string[]>([]);
  const [slots,setSlots]=useState<Record<string,string[]>>({customer:[],frame:[],outcome:[],method:[]});
  const cards = {
    'Business Engine':['Service Contract','Weak Differentiation','Raise Pricing Power'],
    'Market Observatory':['Best Quality','Fast Service','Trusted Team','Documented Protection'],
    'Customer Village':['Hotel Manager','Bad customer complaint','Losing reputation','Make a safer decision','Report'],
    'Positioning Tower':['Hospitality businesses','Documented protection system','protect customer trust','reports, guarantees, and follow-ups'],
    'Proof Court':['Safe','Certification','Clear Process','Written Guarantee'],
    'Experience Route':['Case Study','Website Trust Page','Pricing Page','Service Report','Support Policy'],
    'Identity Studio':['Editorial Premium','Trust and Security','Structured Grid','Operational Proof','Confident'],
    'Activation Hub':['Trust page','Case study','Sales deck','Educational content','Paid campaign']
  } as Record<Building,string[]>;
  const toggle=(c:string)=> setSelected(s=>s.includes(c)?s.filter(x=>x!==c):[...s,c]);
  const resolve=()=>{
    if(building==='Positioning Tower'){ const strong = slots.customer[0]&&slots.frame[0]&&slots.outcome[0]&&slots.method[0]; onResolve(strong?{clarity:12,differentiation:10,alignment:8,proof:2}:{debt:7,clarity:2},{Positioning:`For ${slots.customer[0]}, Brandcraft is the ${slots.frame[0]} that helps them ${slots.outcome[0]} through ${slots.method[0]}.`}); return; }
    if(building==='Activation Hub'&&selected.includes('Paid campaign')) onResolve({debt:10,demand:3,trust:-4},{Activation:selected.join(', ')});
    else onResolve({clarity:6,trust:6,differentiation:6,demand:5,pricing:4,debt:-5,insight:1,proof:1},{[building]:selected.join(', ')});
  }
  const onDragEnd=(e:DragEndEvent)=>{const over=e.over?.id as string|undefined;if(!over) return; setSlots((s:any)=>({...s,[over]:[String(e.active.id)]}));};
  return <div className='space-y-3'>{building==='Positioning Tower'?<DndContext onDragEnd={onDragEnd}><div className='grid grid-cols-2 md:grid-cols-4 gap-2'>{['customer','frame','outcome','method'].map(k=><Drop key={k} id={k} label={k} items={slots[k]||[]}/>)}</div><div className='flex flex-wrap gap-2'>{cards[building].map(c=><Card key={c} id={c} label={c}/>)}</div></DndContext>:<div className='flex flex-wrap gap-2'>{cards[building].map(c=><button key={c} onClick={()=>toggle(c)} className={`px-3 py-2 rounded-lg border ${selected.includes(c)?'bg-cyan-900 border-cyan-400':'bg-slate-800 border-slate-600'}`}>{c}</button>)}</div>}
  {building==='Experience Route'&&<div className='text-xs text-slate-400'>Drag logic simulated via smart card picks in this MVP.</div>}
  <button onClick={resolve} className='px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-violet-500 text-slate-950 font-semibold'>Commit Turn</button></div>
}

function ReportModal({state,report,score,onRestart}:{state:string;report:Record<string,string>;score:number;onRestart:()=>void}){const text=Object.entries(report).map(([k,v])=>`${k}: ${v}`).join('\n');return <div className='fixed inset-0 bg-black/70 flex items-center justify-center p-4'><div className='glass p-6 max-w-2xl w-full'><h2 className='text-2xl mb-2'>{state==='win'?'Victory: Strategy Blueprint':'Run Ended: Strategy Blueprint'}</h2><div className='text-sm text-slate-400 mb-3'>Final Strategy Score {score}</div><pre className='bg-slate-950/70 p-3 rounded max-h-72 overflow-auto text-xs whitespace-pre-wrap'>{text}</pre><div className='mt-4 flex gap-2'><button onClick={()=>navigator.clipboard.writeText(text)} className='px-3 py-2 rounded bg-slate-700'>Copy Report</button><button onClick={()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download='brandcraft-report.txt';a.click();}} className='px-3 py-2 rounded bg-slate-700'>Download Report</button><button onClick={onRestart} className='px-3 py-2 rounded bg-cyan-500 text-slate-950'>Restart Game</button></div></div></div>}
