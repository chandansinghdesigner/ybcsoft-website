import {SITE,SERVICES} from "@/lib/data";
export default function sitemap(){return ["","/about","/industries","/portfolio","/technologies","/contact",...SERVICES.map(s=>`/services/${s.slug}`)].map(p=>({url:SITE.url+p}))}
