"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
import {animate,inView,stagger,motion,useScroll,useReducedMotion} from "framer-motion";

export default function Behaviour(){
  const path=usePathname(), reduce=useReducedMotion(), {scrollYProgress}=useScroll();
  useEffect(()=>{
    document.querySelectorAll("header details").forEach(d=>d.removeAttribute("open"));
    if(reduce) return;
    const hidden:HTMLElement[]=[];
    const stops=[...document.querySelectorAll<HTMLElement>("main .sec, main .cta, footer")].map(sec=>{
      const items=[...sec.querySelectorAll<HTMLElement>("h2, .card, .cols article, .tiles article, .rings figure, .flow li, .split > div, .split > pre, .h-cta, form")];
      const below=sec.getBoundingClientRect().top>innerHeight*0.85;
      if(below) items.forEach(el=>{el.style.opacity="0";hidden.push(el)});
      return inView(sec,()=>{
        sec.classList.add("seen");
        if(below && items.length) animate(items,{opacity:[0,1],y:[40,0]},{duration:0.6,delay:stagger(0.08),ease:"easeOut"});
      },{amount:0.1});
    });
    return ()=>{stops.forEach(stop=>stop());hidden.forEach(el=>el.style.opacity="")};
  },[path,reduce]);
  return <motion.div className="progress" style={{scaleX:scrollYProgress}} aria-hidden/>;
}
