import type {Metadata} from "next";
import "./globals.css";
import {Header,Footer} from "@/components/site";
import Behaviour from "@/components/Behaviour";
import {SITE} from "@/lib/data";
export const metadata:Metadata={metadataBase:new URL(SITE.url),title:{default:"Software Development Company in India | YBCSOFT",template:"%s | YBCSOFT"},description:"YBCSOFT builds custom software, websites, web and mobile apps, and AI automation.",openGraph:{siteName:"YBCSOFT",type:"website",images:["/assets/og/ybcsoft-og.jpg"]},icons:{icon:"/assets/logo/ybcsoft-logo.jpg"}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap"/></head><body><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><Behaviour/></body></html>}
