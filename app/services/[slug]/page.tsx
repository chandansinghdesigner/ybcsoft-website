import {notFound} from "next/navigation";
import {meta,Hero,Sec,Cards,Steps,CTA} from "@/components/site";
import {SERVICES} from "@/lib/data";
type P={params:{slug:string}};
const find=(slug:string)=>SERVICES.find(s=>s.slug===slug);
export const dynamicParams=false;
export const generateStaticParams=()=>SERVICES.map(({slug})=>({slug}));
export function generateMetadata({params}:P){const s=find(params.slug);return s?meta(s.name,s.text,`/services/${s.slug}`):{}}
export default function Page({params}:P){const s=find(params.slug);if(!s)notFound();return <><Hero title={s.name} text={s.text}/><Sec title="What is included"><Cards items={s.features.map(f=>[f,"Scoped to your goals and reviewed with you before release."])}/></Sec><Sec title="How we deliver it" alt><Steps/></Sec><CTA/></>}
