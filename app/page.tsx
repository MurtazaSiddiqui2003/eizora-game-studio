"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, Square, Save, Plus, MousePointer2, Hand, Grid3X3, Layers3, Settings2, FolderOpen, ChevronDown, Code2, Sparkles, Box, Move, Maximize2, CircleHelp, Rocket, Undo2, Redo2 } from "lucide-react";

type Actor = { x: number; y: number; color: string; label: string };

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState("Player");
  const [tool, setTool] = useState("select");
  const [grid, setGrid] = useState(true);
  const [actors, setActors] = useState<Actor[]>([
    { x: 170, y: 220, color: "#67a5ff", label: "Player" },
    { x: 490, y: 285, color: "#8c78ff", label: "Platform" },
    { x: 650, y: 190, color: "#f4b860", label: "Coin" },
  ]);
  const [status, setStatus] = useState("All changes saved");

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let frame = 0;
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#111827"); bg.addColorStop(1, "#0b1020");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      if (grid) {
        ctx.strokeStyle = "rgba(148,163,184,.09)"; ctx.lineWidth = 1;
        for (let x=0; x<w; x+=32) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,h); ctx.stroke(); }
        for (let y=0; y<h; y+=32) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(w,y); ctx.stroke(); }
      }
      ctx.fillStyle = "#1b2940"; ctx.fillRect(0, h-54, w, 54);
      ctx.fillStyle = "#314766"; ctx.fillRect(0, h-54, w, 3);
      actors.forEach(a => {
        const bob = playing && a.label === "Player" ? Math.sin(frame/12)*5 : 0;
        ctx.save(); ctx.shadowColor = a.color; ctx.shadowBlur = selected === a.label ? 22 : 10;
        ctx.fillStyle = a.color;
        if (a.label === "Coin") { ctx.beginPath(); ctx.arc(a.x+18,a.y+18,15,0,Math.PI*2); ctx.fill(); ctx.fillStyle="#fff1bf"; ctx.beginPath(); ctx.arc(a.x+18,a.y+18,6,0,Math.PI*2); ctx.fill(); }
        else if (a.label === "Platform") { ctx.fillRect(a.x,a.y,120,18); ctx.fillRect(a.x+8,a.y+18,104,8); }
        else { ctx.beginPath(); ctx.roundRect(a.x,a.y+bob,38,48,9); ctx.fill(); ctx.fillStyle="rgba(255,255,255,.8)"; ctx.fillRect(a.x+9,a.y+12+bob,5,5); ctx.fillRect(a.x+24,a.y+12+bob,5,5); }
        ctx.restore();
        if (selected === a.label) { ctx.strokeStyle="#9bc5ff"; ctx.setLineDash([5,4]); ctx.strokeRect(a.x-7,a.y-7,a.label==="Platform"?134:52,a.label==="Platform"?42:62); ctx.setLineDash([]); }
      });
      if (playing) { frame++; requestAnimationFrame(draw); }
    };
    draw();
    return () => { frame = 0; };
  }, [actors, grid, playing, selected]);

  const addObject = () => { const label = `Object ${actors.length+1}`; setActors(v=>[...v,{x:280+(v.length%3)*70,y:130+(v.length%2)*65,color:"#52d6b5",label}]); setSelected(label); setStatus("Unsaved changes"); };
  const moveSelected = (dx:number,dy:number) => { setActors(v=>v.map(a=>a.label===selected?{...a,x:Math.max(8,Math.min(850,a.x+dx)),y:Math.max(8,Math.min(420,a.y+dy))}:a)); setStatus("Unsaved changes"); };
  const onCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => { const r=e.currentTarget.getBoundingClientRect(); const x=(e.clientX-r.left)*e.currentTarget.width/r.width, y=(e.clientY-r.top)*e.currentTarget.height/r.height; const hit=[...actors].reverse().find(a=>x>=a.x-8&&x<=a.x+(a.label==="Platform"?130:48)&&y>=a.y-8&&y<=a.y+58); if(hit){setSelected(hit.label); if(tool==="move") moveSelected(0,0);} };

  return <main className="studio">
    <header className="topbar"><div className="brand"><div className="brandMark">E</div><div><b>EIZORA <span>GAME STUDIO</span></b><small>2D GAME CREATION ENVIRONMENT</small></div></div><div className="project"><span className="liveDot"/> Untitled Adventure <ChevronDown size={14}/><span className="saveState">{status}</span></div><div className="topActions"><button className="iconBtn" title="Undo"><Undo2/></button><button className="iconBtn" title="Redo"><Redo2/></button><button className="secondary" onClick={()=>setStatus("Project saved locally") }><Save size={15}/> Save</button><button className="launch" onClick={()=>setPlaying(!playing)}>{playing?<Pause size={15}/>:<Play size={15}/>} {playing?"Pause":"Play game"}</button></div></header>
    <div className="workspace"><aside className="rail"><button className="railBtn active"><MousePointer2/></button><button className="railBtn"><Hand/></button><button className="railBtn"><Move/></button><div className="railSep"/><button className="railBtn"><Grid3X3/></button><button className="railBtn"><Layers3/></button><div className="railBottom"><button className="railBtn"><Settings2/></button><button className="railBtn"><CircleHelp/></button></div></aside>
      <aside className="leftPanel"><div className="panelHead"><span>PROJECT</span><button className="tinyBtn"><Plus size={14}/></button></div><div className="projectTree"><div className="treeRow"><ChevronDown size={13}/><FolderOpen size={15}/> <b>Untitled Adventure</b></div><div className="treeChild active"><Box size={14}/> Scene 01 <span>●</span></div><div className="treeChild"><Code2 size={14}/> Game Logic</div><div className="treeChild"><Sparkles size={14}/> Assets</div></div><div className="panelHead objectHead"><span>SCENE OBJECTS</span><button className="tinyBtn" onClick={addObject}><Plus size={14}/></button></div><div className="objectList">{actors.map(a=><button key={a.label} className={`objectRow ${selected===a.label?"selected":""}`} onClick={()=>setSelected(a.label)}><span className="objectDot" style={{background:a.color}}/><span>{a.label}</span><span className="eye">◉</span></button>)}</div><div className="leftFoot"><span className="liveDot"/> Scene ready <span>v0.1.0</span></div></aside>
      <section className="center"><div className="sceneBar"><div><span className="crumb">SCENES</span><span className="slash">/</span><b>Scene 01</b><span className="tag">EDITING</span></div><div className="sceneTools"><button className={tool==="select"?"toolActive":""} onClick={()=>setTool("select")}><MousePointer2 size={14}/> Select</button><button className={tool==="move"?"toolActive":""} onClick={()=>setTool("move")}><Move size={14}/> Move</button><button className={grid?"toolActive":""} onClick={()=>setGrid(!grid)}><Grid3X3 size={14}/></button><button><Maximize2 size={14}/></button></div></div><div className="canvasWrap"><div className="canvasMeta"><span><span className="liveDot"/> SCENE VIEW</span><span>960 × 540 <i>•</i> 100%</span></div><div className="canvasStage"><canvas ref={canvasRef} width={960} height={540} onClick={onCanvasClick}/><div className="canvasHint">Click an object to select it · Add objects with +</div></div><div className="timeline"><div className="timelineHead"><span>ANIMATION TIMELINE</span><span>00:00:00 <i>•</i> 60 FPS</span></div><div className="timelineTrack"><span className="trackLabel">Player</span><div className="trackLine"><span className="keyframe"/></div></div><div className="timelineTrack"><span className="trackLabel">Platform</span><div className="trackLine"/></div></div></div><footer className="bottomBar"><span>● Ready</span><span>WebGL preview <i>•</i> Local project</span><span>100%</span></footer></section>
      <aside className="rightPanel"><div className="panelHead"><span>INSPECTOR</span><Settings2 size={14}/></div><div className="inspectorTitle"><span className="objectDot" style={{background:actors.find(a=>a.label===selected)?.color||"#67a5ff"}}/><b>{selected}</b><span className="tag">OBJECT</span></div><div className="inspectorSection"><div className="sectionTitle"><ChevronDown size={13}/> TRANSFORM</div><label>POSITION</label><div className="numberGrid"><div><small>X</small><input type="number" value={Math.round(actors.find(a=>a.label===selected)?.x||0)} onChange={e=>{setActors(v=>v.map(a=>a.label===selected?{...a,x:Number(e.target.value)}:a));setStatus("Unsaved changes")}}/></div><div><small>Y</small><input type="number" value={Math.round(actors.find(a=>a.label===selected)?.y||0)} onChange={e=>{setActors(v=>v.map(a=>a.label===selected?{...a,y:Number(e.target.value)}:a));setStatus("Unsaved changes")}}/></div></div><label>SIZE</label><div className="numberGrid"><div><small>W</small><input value={selected==="Platform"?"120":"48"} readOnly/></div><div><small>H</small><input value={selected==="Platform"?"26":"48"} readOnly/></div></div></div><div className="inspectorSection"><div className="sectionTitle"><ChevronDown size={13}/> APPEARANCE</div><label>OBJECT COLOR</label><div className="colorRow">{["#67a5ff","#8c78ff","#f4b860","#52d6b5","#f1789a"].map(c=><button key={c} style={{background:c}} onClick={()=>setActors(v=>v.map(a=>a.label===selected?{...a,color:c}:a))}/>)}</div></div><div className="inspectorSection"><div className="sectionTitle"><ChevronDown size={13}/> BEHAVIOURS</div><div className="emptyBehaviour">No behaviours attached yet.<button onClick={()=>setStatus("Behaviour system is coming in the next build.")}> <Plus size={13}/> Add behaviour</button></div></div><div className="inspectorTip"><Sparkles size={15}/><span><b>Quick tip</b> Select an object and adjust its transform to shape your scene.</span></div></aside>
    </div><div className="statusbar"><span> EIZORA LABS <i>•</i> GAME STUDIO</span><span>BUILD 001 <i>•</i> PRE-ALPHA</span><span><span className="liveDot"/> SYSTEM ONLINE</span></div>
  </main>;
}
