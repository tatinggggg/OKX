import React, { useState } from 'react';
import { BASE_T, Btn } from '../components/Shared';
import { DEFAULT_TERMS } from '../constants';

export function DailyTermsModal({ T, user, setUser, users, setUsers, terms, C, onAgree }: any) {
  const [ok, setOk] = useState(false);
  const go = async () => {
    if(!ok)return;
    const u={...user,lastTermsAgreedDate:new Date().toDateString()};
    setUser(u);
    const up=(users||[]).map((x: any)=>x.id===u.id?u:x); setUsers(up);
    localStorage.setItem("users",JSON.stringify(up));
    onAgree();
  };
  return (
    <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.5)",zIndex:600,display:"flex",alignItems:"flex-end"}}>
      <div style={{background:T.cardBg||"#fff",borderRadius:"20px 20px 0 0",width:"100%",maxHeight:"80vh",display:"flex",flexDirection:"column"}}>
        <div style={{padding:"16px 20px 0",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{color:BASE_T.text1,fontSize:17,fontWeight:700}}>Daily Agreement</div>
          <span style={{color:BASE_T.text5,fontSize:12}}>v{C?.termsVersion||"1.0"}</span>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"12px 20px"}}><pre style={{color:BASE_T.text2,fontSize:12,lineHeight:1.7,fontFamily:T.fontFamily||BASE_T.font,whiteSpace:"pre-wrap"}}>{(terms||DEFAULT_TERMS).slice(0,500)}…</pre></div>
        <div style={{padding:"12px 20px 24px"}}>
          <div style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:14,cursor:"pointer"}} onClick={()=>setOk(!ok)}>
            <div style={{width:22,height:22,borderRadius:6,border:`2px solid ${ok?T.accent:BASE_T.border2}`,background:ok?T.accent:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>{ok&&<span style={{color:"#fff",fontSize:14,fontWeight:700}}>✓</span>}</div>
            <div style={{color:BASE_T.text2,fontSize:14,lineHeight:1.6}}>I agree to the Terms & Conditions for today's session.</div>
          </div>
          <Btn T={T} onClick={go} full size="lg" disabled={!ok}>Continue →</Btn>
        </div>
      </div>
    </div>
  );
}

export function BottomNav({ tab, setTab, uid, T }: any) {
  const items = [{id:"home",label:"Home",icon:"⌂"},{id:"markets",label:"Markets",icon:"📊"},{id:"trade",label:"Trade",icon:"⚡"},{id:"p2p",label:"P2P",icon:"🤝"},{id:"assets",label:"Assets",icon:"💼"}];
  return (
    <div style={{position:"absolute",bottom:0,left:0,right:0,background:T.cardBg||"#fff",borderTop:`1px solid ${BASE_T.border}`,display:"flex",paddingBottom:10,zIndex:100}}>
      {items.map(it=>{
        const active = tab===it.id;
        return (
          <button key={it.id} onClick={()=>{setTab(it.id);window.location.hash = `/user/${uid}/${it.id}`;}} style={{flex:1,background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",padding:"10px 0 4px",gap:3,fontFamily:T.fontFamily||BASE_T.font}}>
            <span style={{fontSize:19}}>{it.icon}</span>
            <span style={{fontSize:10,fontWeight:active?700:400,color:active?T.accent:BASE_T.text4}}>{it.label}</span>
            {active&&<div style={{width:4,height:4,borderRadius:"50%",background:T.accent}}/>}
          </button>
        );
      })}
    </div>
  );
}

export function Toast({ toast }: any) {
  return (
    <div style={{position:"absolute",top:18,left:"50%",transform:"translateX(-50%)",background:toast.type==="success"?BASE_T.profitBg:BASE_T.lossBg,border:`1px solid ${toast.type==="success"?BASE_T.profit:BASE_T.loss}`,color:toast.type==="success"?BASE_T.profit:BASE_T.loss,padding:"9px 22px",borderRadius:100,fontSize:13,fontWeight:600,zIndex:1000,whiteSpace:"nowrap",boxShadow:"0 4px 20px rgba(0,0,0,0.12)",pointerEvents:"none"}}>
      {toast.type==="success"?"✓ ":"⚠ "}{toast.msg}
    </div>
  );
}
