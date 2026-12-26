import {meta,Hero,Sec,Cards,Steps,CTA} from "@/components/site";
import {SITE,SERVICES,INDUSTRIES,TECH,PROJECTS} from "@/lib/data";
export const metadata=meta("Portfolio","Project concepts showing what YBCSOFT can build.","/portfolio");
export default function Page(){return <><Hero title="Our work" text="Illustrative concepts showing the kinds of products we can build."/><Sec title="Project concepts"><div className="grid">{PROJECTS.map(p=><article className="card" key={p.id}><img src={`/assets/images/${p.id}.svg`} alt={`${p.name} illustration`} loading="lazy"/><h3>{p.name}</h3><p>{p.cat}</p><details><summary>View project</summary><p>{p.text}</p><p>Technologies: {p.tech}</p></details></article>)}</div></Sec><CTA/></>}
