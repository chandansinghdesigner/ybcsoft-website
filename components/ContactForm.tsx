"use client";
import {useState} from "react";
import {SITE,SERVICES} from "@/lib/data";

export default function ContactForm(){
  const [status,setStatus]=useState("");
  const [sending,setSending]=useState(false);

  async function send(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    const form=e.currentTarget, data=new FormData(form);
    if(data.get("website")) return; // spam bot
    data.delete("website");
    data.append("access_key",SITE.web3formsKey);
    data.append("subject",`New Project Inquiry from ${data.get("name")}`);
    data.append("from_name","YBCSOFT Website");
    setSending(true); setStatus("");
    try{
      const res=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{Accept:"application/json"},body:data});
      const json=await res.json();
      if(json.success){form.reset();setStatus("Thank you. We have your inquiry.");}
      else setStatus(json.message||"Could not send. Please try again.");
    }catch{
      setStatus(`Network error. Please email ${SITE.email}.`);
    }finally{setSending(false);}
  }

  return (
    <form onSubmit={send}>
      <label>Full Name *<input name="name" required/></label>
      <label>Email Address *<input name="email" type="email" required/></label>
      <label>Phone Number<input name="phone" type="tel"/></label>
      <label>Company Name<input name="company"/></label>
      <label>Service Required<select name="service">{SERVICES.map(s=><option key={s.slug}>{s.name}</option>)}</select></label>
      <label>Budget<select name="budget">{["Not sure yet","Under ₹50,000","₹50,000 to ₹2 lakh","₹2 lakh to ₹5 lakh","Above ₹5 lakh"].map(b=><option key={b}>{b}</option>)}</select></label>
      <label className="full">Project Description *<textarea name="message" rows={5} required minLength={10}/></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{position:"absolute",left:-9999}}/>
      <button className="btn" disabled={sending}>{sending?"Sending...":"Send Your Inquiry"}</button>
      <p role="status">{status}</p>
    </form>
  );
}