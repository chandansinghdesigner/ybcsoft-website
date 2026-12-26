import {meta,Hero,Sec,Cards,Steps,CTA} from "@/components/site";
import {SITE,SERVICES,INDUSTRIES,TECH,PROJECTS} from "@/lib/data";
export const metadata=meta("About us","Who YBCSOFT is, what we value and how we work.","/about");
export default function Page(){return <><Hero title="About YBCSOFT" text="A software team focused on useful products and plain communication."/>
<Sec title="Company overview and our story"><p>YBCSOFT builds custom software, websites and apps. Our approach starts from a simple observation: many businesses work around tools that do not fit them. We build software that does.</p></Sec>
<Sec title="Mission and vision" alt><Cards items={[["Mission","Make dependable technology practical for businesses of every size."],["Vision","Be the partner clients return to as they grow."]]}/></Sec>
<Sec title="Core values"><Cards items={[["Honesty","We say what is possible, what it costs and what can wait."],["Craft","Accessible, tested and maintainable work."],["Ownership","We follow a problem through to a working fix."]]}/></Sec>
<Sec title="Expertise and capabilities" alt><Cards items={[["Product design","Research, flows and prototypes."],["Engineering","Web, mobile, backend and databases."],["Delivery","Testing, deployment and support."]]}/></Sec>
<Sec title="Why businesses can trust us"><p>We work to written milestones, show progress as we go and agree code handover terms up front.</p></Sec><CTA/></>}
