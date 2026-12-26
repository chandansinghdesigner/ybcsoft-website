import {meta,Hero,Sec,Cards,Steps,CTA} from "@/components/site";
import {SITE,SERVICES,INDUSTRIES,TECH,PROJECTS} from "@/lib/data";
export const metadata=meta("Technologies","Frontend, backend, mobile, database, cloud and AI tools.","/technologies");
export default function Page(){return <><Hero title="Technologies we work with" text="We choose tools for your product, budget and the people who will maintain it."/><Sec title="Our stack"><Cards items={TECH}/></Sec><CTA/></>}
