"use client";

import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";

export default function CollectorAuthForm(){
  const [mode,setMode]=useState<"signup"|"signin">("signup");const [email,setEmail]=useState("");const [name,setName]=useState("");const [password,setPassword]=useState("");const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);
  async function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();setMessage("");setBusy(true);try{const result=mode==="signup"?await authClient.signUp.email({email,password,name}):await authClient.signIn.email({email,password,callbackURL:"/account"});if(result.error)throw new Error(result.error.message||"Unable to authenticate.");setMessage(mode==="signup"?"Account created. You’re signed in.":"Signed in successfully.");}catch(e){setMessage(e instanceof Error?e.message:"Could not complete the request.")}finally{setBusy(false)}}
  return <form className="form-grid" onSubmit={submit}>
    {mode==="signup"&&<div className="form-field full-span"><label htmlFor="collector-name">Display name</label><input id="collector-name" autoComplete="name" value={name} onChange={e=>setName(e.target.value)} required maxLength={80}/></div>}
    <div className="form-field full-span"><label htmlFor="collector-email">Email</label><input id="collector-email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
    <div className="form-field full-span"><label htmlFor="collector-password">Password</label><input id="collector-password" type="password" autoComplete={mode==="signup"?"new-password":"current-password"} minLength={8} value={password} onChange={e=>setPassword(e.target.value)} required/></div>
    <div className="full-span"><button className="button-primary" type="submit" disabled={busy}>{busy?"Please wait…":mode==="signup"?"Create account":"Sign in"}</button><button type="button" className="button-secondary" style={{marginLeft:10,color:"var(--ink)"}} onClick={()=>{setMode(mode==="signup"?"signin":"signup");setMessage("")}}>{mode==="signup"?"Already have an account? Sign in":"New to TCGNow? Create an account"}</button></div>
    {message&&<p className="full-span" role="status" style={{margin:0,color:"var(--ink)"}}>{message}</p>}
  </form>
}
