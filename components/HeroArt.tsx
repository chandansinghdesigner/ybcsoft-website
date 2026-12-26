import {Globe,Smartphone,Cpu,Database,CloudUpload,Headphones} from "lucide-react";
const ICONS=[[Headphones,70,210,"#ffd000"],[CloudUpload,130,105,"#ffd000"],[Globe,265,52,"#e5e5e5"],[Smartphone,405,100,"#ff2a32"],[Cpu,480,205,"#ffd000"],[Database,465,310,"#e5e5e5"]] as const;
export default function HeroArt(){return <svg className="art" viewBox="0 0 540 420" aria-hidden>
<defs><linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ed1c24"/><stop offset="1" stopColor="#ffd000"/></linearGradient></defs>
<path className="arc" d="M70 270C70 -20 480 -20 480 270"/><ellipse className="glow" cx="270" cy="375" rx="190" ry="28"/>
<rect x="130" y="180" width="260" height="170" rx="12" fill="#0d0d0f" stroke="#ffd000" strokeWidth="4"/>
{[0,1,2,3,4,5,6].map(i=><rect key={i} className="ln" x={150+(i%3)*14} y={200+i*20} width={90+(i*37)%90} height="6" rx="3" fill={["#ffd000","#ff2a32","#ffd000"][i%3]} style={{animationDelay:`${i*.25}s`}}/>)}
<path d="M95 352H425L405 372H115Z" fill="#8a8a92"/>
<rect x="335" y="215" width="88" height="160" rx="16" fill="url(#scr)" stroke="#0d0d0f" strokeWidth="6"/>
{ICONS.map(([Icon,x,y,c],i)=><g key={i} className="node" style={{animationDelay:`${-i*.6}s`,color:c}}><circle cx={x} cy={y} r="32"/><Icon x={x-17} y={y-17} width={34} height={34}/></g>)}
</svg>}
