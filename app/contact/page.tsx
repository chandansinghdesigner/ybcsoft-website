import {meta,Hero,Sec,Cards,Steps,CTA} from "@/components/site";
import {SITE,SERVICES,INDUSTRIES,TECH,PROJECTS} from "@/lib/data";
import ContactForm from "@/components/ContactForm";
export const metadata=meta("Contact us","Discuss your software, website or app project with YBCSOFT.","/contact");
export default function Page(){return <><section className="hero"><div className="wrap"><h1>Let’s discuss your project</h1><p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or <a href={SITE.wa}>message us on WhatsApp</a> at {SITE.phone}.</p></div></section><Sec title="Send us the details"><ContactForm/></Sec></>}
