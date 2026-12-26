import HeroArt from "@/components/HeroArt";
import {Atom,Server,Smartphone as Phone,Database,Cloud,Cpu} from "lucide-react";
import Link from "next/link";
import {Code2,Smartphone,Bot,Wrench} from "lucide-react";
import {Rings,Flow} from "@/components/Graphics";
import {INDUSTRIES,TECH} from "@/lib/data";

const GROUPS=[
 {Icon:Code2,title:"Software & enterprise",text:"Connect teams and business records in one place.",links:[["custom-software","Custom software"],["enterprise","Enterprise"]]},
 {Icon:Smartphone,title:"Web & mobile",text:"Reach customers and staff on any device.",links:[["web-apps","Web apps"],["mobile-apps","Mobile apps"]]},
 {Icon:Bot,title:"AI & automation",text:"Hand routine reading and replying to software.",links:[["ai-automation","AI integration"]]},
 {Icon:Wrench,title:"Design & support",text:"Plan clear screens and keep them working after launch.",links:[["ui-ux","UI/UX design"],["support","Support"]]},
];

export default function Page(){return <div className="home">
<section className="h-hero"><div className="wrap split">
 <div><h1>Software built around your business</h1><p>We design and build websites, apps and automation for startups and growing companies.</p>
  <div className="row"><Link className="btn" href="/contact">Discuss a project</Link><a className="btn ghost" href="#services">Explore services</a></div></div>
 <HeroArt/>
</div></section>

<section className="sec"><div className="wrap"><h2>YBCSOFT at a glance</h2><Rings/></div></section>

<section className="sec alt" id="services"><div className="wrap"><h2>Our services</h2><div className="cols">
 {GROUPS.map(({Icon,title,text,links})=><article key={title}><Icon size={44} aria-hidden/><h3>{title}</h3><p>{text}</p><div className="row">{links.map(([slug,name])=><Link key={slug} href={`/services/${slug}`}>{name}</Link>)}</div></article>)}
</div></div></section>

<section className="sec"><div className="wrap"><h2>How your project moves</h2><Flow/></div></section>

<section className="sec alt"><div className="wrap"><h2>Software for your industry</h2><div className="tabs">
 {INDUSTRIES.map(([name,text],i)=><details key={name} name="industry" open={i===0}><summary>{name}</summary><div><h3>{name}</h3><p>{text}</p><Link href="/contact">Talk to us about {name.toLowerCase()}</Link></div></details>)}
</div></div></section>

<section className="sec"><div className="wrap split">
 <div><h2>From an idea to working software</h2><p>You review screens and working features at each stage, so changes happen early.</p><br/><Link className="btn" href="/portfolio">Explore our work</Link></div>
 <pre className="code" aria-label="Code sample"><code>{`// Your next idea starts here
const project = {
  idea: "yours",
  team: "YBCSOFT",
};

async function build() {
  await design(project);
  await develop(project);
  return deliver(project);
}`}</code></pre>
</div></section>

<section className="sec alt"><div className="wrap"><h2>Technology we use</h2><div className="tiles">
 {TECH.map(([h,p],i)=>{const Icon=[Atom,Server,Phone,Database,Cloud,Cpu][i%6];return <article key={h}><Icon size={32} aria-hidden/><div><h3>{h}</h3><p>{p}</p></div></article>})}
</div></div></section>

<section className="sec"><div className="wrap"><div className="h-cta"><h2>What would you like to build?</h2><div><p>Tell us what your team needs and which systems you use today.</p><Link className="btn" href="/contact">Discuss your project</Link></div></div></div></section>
</div>}
