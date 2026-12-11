import {useEffect,useState} from 'react';
import {featuredProjects,additionalProjects} from './data.mjs';

const roles=['Full-stack developer','AI/ML student','Student product creator'];
const worlds=[
 {id:'ai',label:'AI & intelligence',color:'#8cac91',ink:'#192e26',description:'Intelligent systems for cities, environmental risk and disaster-response research.',names:['UrbanPulse Guardian AI','ThermoGuard AI','RESQ-X'],glyph:'✳'},
 {id:'dev',label:'Full-stack engineering',color:'#9caec9',ink:'#223147',description:'Practical applications, authenticated workflows and data-driven interfaces.',names:['FORGE','Hotel & Restaurant Management System','Smart Parking System','CouponDS'],glyph:'⌘'},
 {id:'student',label:'Student experience',color:'#d6b48b',ink:'#493723',description:'Learning tools and academic productivity, built for students.',names:['The Student OS','UniConnect'],glyph:'✦'}
];
const projects=[...featuredProjects,...additionalProjects];

export function RoleCard(){
 const [index,setIndex]=useState(0),[playing,setPlaying]=useState(()=>typeof matchMedia!=='undefined'&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
 useEffect(()=>{if(!playing)return;const timer=setInterval(()=>setIndex(i=>(i+1)%roles.length),3600);return()=>clearInterval(timer);},[playing]);
 return <div className="role-card"><span className="role-caption">I am a</span><div className="role-paper"><span className="role-rings" aria-hidden="true">○ ○ ○ ○ ○ ○ ○ ○</span><strong key={index}>{roles[index]}</strong><button type="button" aria-label={playing?'Pause rotating roles':'Resume rotating roles'} onClick={()=>setPlaying(v=>!v)}>{playing?'Ⅱ':'▶'}</button></div><div className="role-controls" role="group" aria-label="Choose introduction role">{roles.map((role,i)=><button type="button" key={role} aria-label={role} aria-pressed={index===i} onClick={()=>{setPlaying(false);setIndex(i);}}/>)}</div></div>;
}

export function ThemeSwitch(){
 const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('portfolio-theme')==='light'?'light':'dark';}catch{return 'dark';}});
 useEffect(()=>{document.documentElement.dataset.portfolioTheme=theme;try{localStorage.setItem('portfolio-theme',theme);}catch{}},[theme]);
 return <button className="studio-theme" type="button" aria-label={theme==='dark'?'Switch to light theme':'Switch to dark theme'} onClick={()=>setTheme(t=>t==='dark'?'light':'dark')}><span aria-hidden="true">{theme==='dark'?'☀':'☾'}</span><span className="theme-word">{theme==='dark'?'Light':'Dark'}</span></button>;
}

export function WorldDoors(){
 const [active,setActive]=useState('ai');
 const [opened,setOpened]=useState(false);
 const world=worlds.find(w=>w.id===active);
 const selected=world.names.map(name=>projects.find(p=>p.name===name)).filter(Boolean);
 function choose(id){if(id===active)setOpened(v=>!v);else{setActive(id);setOpened(true);}}
 return <section id="explore" className="world-section"><div className="container"><div className="section-label">01 / Explore my world</div><div className="world-heading"><h2 className="section-title">Behind every door,<br/>an idea.</h2><p>Three paths. One curiosity.<br/>Choose a door to explore my work.</p></div>
 <div className="world-doors">{worlds.map((w,i)=><button key={w.id} type="button" className={'world-door'+(active===w.id&&opened?' is-open':'')} style={{'--door-color':w.color,'--door-ink':w.ink}} aria-expanded={active===w.id&&opened} aria-controls="world-detail" onClick={()=>choose(w.id)}><span className="door-index">0{i+1} / DOMAIN</span><span className="door-scene"><span className="door-frame"><span className="door-interior"><span>{w.glyph}</span><small>EXPLORE</small></span><span className="door-leaf"><span className="door-panel"><span className="door-plaque">{w.label}</span></span><span className="door-handle"/></span></span></span><span className="door-label">{w.label}<span aria-hidden="true">↗</span></span></button>)}</div>
 <div id="world-detail" className="world-detail" hidden={!opened}><div><span className="world-eyebrow">{world.label}</span><h3>{world.description}</h3></div><div className="world-links">{selected.map(p=><a key={p.name} href={p.live} target="_blank" rel="noopener noreferrer">{p.name}<span aria-hidden="true">↗</span></a>)}</div></div>
 <a className="world-all" href="#projects">View every project ↓</a></div></section>;
}

function DeviceArt({kind}){
 return <div className={'device-art art-'+kind} aria-hidden="true"><div className="device-halo"/><div className="device-laptop"><div className="device-top"><i/><i/><i/><span>CONCEPT / INTERFACE</span></div><div className="device-screen"><div className="device-sidebar"><b/><i/><i/><i/><i/></div><div className="device-body"><div className="device-title"/><div className="device-stats"><i/><i/><i/></div>{kind==='map'?<svg viewBox="0 0 220 110"><g stroke="#486a68" strokeWidth="5" fill="none"><path d="M-10 20L50 39 106 15 150 48 230 25M-10 85L54 68 110 92 170 64 230 89M35 -10L50 39 54 68 78 120M126 -10L106 15 120 57 110 92 127 120M186 -10L150 48 170 64 195 120"/></g><g fill="#b6e8c4"><circle cx="50" cy="39" r="5"/><circle cx="120" cy="57" r="5"/><circle cx="170" cy="64" r="5"/></g><path d="M50 39L120 57 170 64" stroke="#b6e8c4" strokeDasharray="4 3" fill="none"/></svg>:<div className="device-grid">{Array.from({length:6},(_,i)=><span key={i}><b/><i/><i/></span>)}</div>}</div></div></div><div className="device-base"/><div className="device-phone"><div className="phone-camera"/><div className="phone-head"/>{Array.from({length:4},(_,i)=><div className="phone-row" key={i}><b/><span><i/><i/></span></div>)}</div><span className="device-caption">Illustrative UI graphic · not a live screenshot</span></div>;
}
export function Spotlight(){
 const choices=[{name:'UrbanPulse Guardian AI',kind:'map'},{name:'FORGE',kind:'career'},{name:'The Student OS',kind:'learn'}];
 const [index,setIndex]=useState(0);
 const selection=choices[index],p=projects.find(x=>x.name===selection.name);
 return <section id="showcase" className="spotlight-section"><div className="container"><div className="section-label">02 / Selected work</div><h2 className="section-title">From an idea to a product.</h2><div className="spotlight-tabs" role="group" aria-label="Choose project showcase">{choices.map((x,i)=><button type="button" key={x.name} aria-pressed={i===index} onClick={()=>setIndex(i)}>{String(i+1).padStart(2,'0')} <span>{x.name}</span></button>)}</div><div className="spotlight-grid" key={p.name}><DeviceArt kind={selection.kind}/><div className="spotlight-copy"><span className="world-eyebrow">{p.category}</span><h3>{p.name}</h3><p>{p.description}</p><div className="spotlight-stack">{p.stack.map(t=><span key={t}>{t}</span>)}</div><div className="spotlight-actions"><a className="btn-primary" href={p.live} target="_blank" rel="noopener noreferrer">Open project ↗</a><a className="btn-ghost" href={p.github} target="_blank" rel="noopener noreferrer">Source code ↗</a></div></div></div></div></section>;
}
export function JourneyYears(){
 const milestones=[{year:'2025',title:'The beginning',text:'Started B.Tech CSE (AI/ML) at NIET; built programming and web-development foundations.'},{year:'2026',title:'Building in public',text:'Projects, hackathons, DSA and Python certifications, and the SEGUE 3.0 Diversity Champion team award.'},{year:'2027–29',title:'The road ahead',text:'Planned: stronger engineering foundations, internships, responsible AI systems and graduation in 2029.'}];
 const [index,setIndex]=useState(1);const m=milestones[index];
 return <div className="year-experience"><div className="year-controls" role="group" aria-label="Explore journey years">{milestones.map((x,i)=><button key={x.year} type="button" aria-pressed={index===i} onClick={()=>setIndex(i)}>{x.year}</button>)}</div><div className="year-display" key={m.year}><strong>{m.year}</strong><div><span className="world-eyebrow">{index===2?'PLANNED / FUTURE':'MILESTONE'}</span><h3>{m.title}</h3><p>{m.text}</p></div></div></div>;
}
export function useCinematicMotion(){
 useEffect(()=>{
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.documentElement;
 let raf=0;
 function scroll(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const max=root.scrollHeight-innerHeight;root.style.setProperty('--reading-progress',max>0?Math.min(1,Math.max(0,scrollY/max)):0);});}
 const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){if(!media.matches)e.target.classList.add('cinematic-enter');observer.unobserve(e.target);}},{threshold:.12});
 document.querySelectorAll('.world-doors,.spotlight-grid,.year-experience,.project-card,.contact-grid').forEach(el=>observer?.observe(el));
 window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll);scroll();
 return()=>{observer?.disconnect();cancelAnimationFrame(raf);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);};
 },[]);
}
