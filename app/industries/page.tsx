import {meta,Hero,Sec,Cards,Steps,CTA} from "@/components/site";
import {SITE,SERVICES,INDUSTRIES,TECH,PROJECTS} from "@/lib/data";
export const metadata=meta("Industries","Software for healthcare, education, retail, finance, logistics, real estate and enterprise.","/industries");
export default function Page(){return <><Hero title="Software for your industry" text="Every sector has its own records, rules and handoffs. We start there."/><Sec title="Where we can help"><Cards items={INDUSTRIES}/></Sec><CTA/></>}
