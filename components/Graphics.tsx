import {STEPS,SERVICES,INDUSTRIES,TECH} from "@/lib/data";

export function Orbit(){const nodes=["Web","Mobile","AI","Design","Cloud","Support"];
return <svg className="orbit" viewBox="0 0 400 400" role="img" aria-label={`YBCSOFT services: ${nodes.join(", ")}`}>
 <circle className="ring" cx="200" cy="200" r="145"/><circle className="ring rev" cx="200" cy="200" r="85"/>
 {nodes.map((n,i)=>{const a=i*Math.PI/3-Math.PI/2,x=Math.round(200+145*Math.cos(a)),y=Math.round(200+145*Math.sin(a));
 return <g key={n}><line className="wire" x1="200" y1="200" x2={x} y2={y}/><g className="node" style={{animationDelay:`${-i*0.6}s`}}><circle cx={x} cy={y} r="39"/><text x={x} y={y+4}>{n}</text></g></g>})}
 <circle className="core" cx="200" cy="200" r="54"/><text className="name" x="200" y="205">YBCSOFT</text>
</svg>}

export const Rings=()=><div className="rings"><svg width="0" height="0" style={{position:"absolute"}} aria-hidden><linearGradient id="rg"><stop stopColor="#ed1c24"/><stop offset="1" stopColor="#ffd000"/></linearGradient></svg>{[[SERVICES.length,"Services"],[INDUSTRIES.length,"Industries"],[STEPS.length,"Delivery steps"],[TECH.length,"Technology areas"]].map(([n,t])=><figure key={t}><svg viewBox="0 0 100 100" aria-hidden><circle cx="50" cy="50" r="42"/><circle className="draw" cx="50" cy="50" r="42" pathLength={1}/><text x="50" y="61">{n}</text></svg><figcaption>{t}</figcaption></figure>)}</div>;

export const Flow=()=><ol className="flow">{STEPS.map(([h,p],i)=><li key={h} style={{animationDelay:`${i*0.2}s`}}><b>{i+1}</b><h3>{h}</h3><p>{p}</p></li>)}</ol>;
