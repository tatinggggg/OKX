import React from 'react';
import { LucideIcon } from 'lucide-react';

export const BASE_T = {
  bg:"var(--bg)", layer1:"var(--layer1)", layer2:"var(--layer2)", surface:"var(--surface)",
  border:"var(--border)", border2:"var(--border2)",
  text1:"var(--text1)", text2:"var(--text2)", text3:"var(--text3)",
  text4:"var(--text4)", text5:"var(--text5)", white:"#ffffff",
  profit:"var(--profit)", profitBg:"var(--profitBg)",
  loss:"var(--loss)",  lossBg:"var(--lossBg)",
  warn:"var(--warn)",  warnBg:"var(--warnBg)",
  shadow:"var(--shadow)",
  shadowMd:"var(--shadowMd)",
  font:"'DM Sans','Helvetica Neue',Arial,sans-serif",
  fontMono:"'JetBrains Mono','Fira Code',monospace",
};

export const mkTheme = (cfg: any = {}) => ({
  ...BASE_T,
  accent:   (cfg.primaryColor === '#5cb800' || !cfg.primaryColor) ? "var(--accent)" : cfg.primaryColor,
  accent2:  cfg.secondaryColor || "#0ea5e9",
  cardBg:   cfg.cardBg         || "var(--layer1)",
  btnRadius:(cfg.btnRadius === '100px' ? '8px' : cfg.btnRadius) || "8px",
  cardRadius:(cfg.cardRadius === '14px' ? '12px' : cfg.cardRadius) || "12px",
  fontFamily:(cfg.fontFamily === "'DM Sans',sans-serif" ? "'Inter',sans-serif" : cfg.fontFamily) || "'Inter',sans-serif",
});

export const Divider = ({mx=0}: {mx?: number}) => <div style={{height:1,background:BASE_T.border,margin:`4px ${mx}px`}}/>;

export function CoinIcon({ coin, size=36 }: {coin: any, size?: number}) {
  return (
    <div style={{ width:size,height:size,borderRadius:"50%",background:`${coin.color}18`,border:`1.5px solid ${coin.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,color:coin.color,fontSize:size*0.38,flexShrink:0 }}>{coin.icon}</div>
  );
}

export function StatusBadge({ status }: {status: string}) {
  const MAP: Record<string, any> = { active:{c:BASE_T.profit,bg:BASE_T.profitBg,l:"Active"}, frozen:{c:"#0369a1",bg:"#e0f2fe",l:"Frozen"}, hold:{c:BASE_T.warn,bg:BASE_T.warnBg,l:"On Hold"}, deactivated:{c:BASE_T.loss,bg:BASE_T.lossBg,l:"Deactivated"}, suspended:{c:"#7c3aed",bg:"#f3e8ff",l:"Suspended"}, pending:{c:BASE_T.warn,bg:BASE_T.warnBg,l:"Pending"}, completed:{c:BASE_T.profit,bg:BASE_T.profitBg,l:"Completed"}, failed:{c:BASE_T.loss,bg:BASE_T.lossBg,l:"Failed"}, approved:{c:BASE_T.profit,bg:BASE_T.profitBg,l:"Approved"} };
  const s = MAP[status]||MAP.pending;
  return <span style={{background:s.bg,color:s.c,fontSize:11,fontWeight:700,padding:"3px 9px",borderRadius:100}}>● {s.l}</span>;
}

export function Inp({ label, val, onChange, type="text", placeholder="", readOnly=false, mono=false, hint="", T }: any) {
  const theme = T || BASE_T;
  return (
    <div style={{marginBottom:12}}>
      {label && <div style={{color:theme.text4,fontSize:12,marginBottom:5,fontWeight:500}}>{label}</div>}
      <input type={type} value={val} onChange={e=>onChange(e.target.value)} placeholder={placeholder} readOnly={readOnly}
        style={{width:"100%",background:readOnly?theme.surface:theme.layer1,border:`1.5px solid ${theme.border}`,borderRadius:10,padding:"11px 14px",color:readOnly?theme.text4:theme.text1,fontSize:14,outline:"none",boxSizing:"border-box",fontFamily:mono?"monospace":theme.fontFamily||BASE_T.font,WebkitAppearance:"none"}}/>
      {hint && <div style={{color:theme.text5,fontSize:11,marginTop:4}}>{hint}</div>}
    </div>
  );
}

export function Toggle({ label, val, onChange, sub="", T }: any) {
  const theme = T || BASE_T;
  return (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0"}}>
      <div><div style={{color:theme.text2,fontSize:14,fontWeight:500}}>{label}</div>{sub&&<div style={{color:theme.text4,fontSize:12,marginTop:1}}>{sub}</div>}</div>
      <div onClick={()=>onChange(!val)} style={{width:46,height:26,borderRadius:100,background:val?theme.accent:theme.border,cursor:"pointer",position:"relative",transition:"background 0.2s",flexShrink:0}}>
        <div style={{position:"absolute",top:3,left:val?22:3,width:20,height:20,borderRadius:"50%",background:"#fff",transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}}/>
      </div>
    </div>
  );
}

export function Btn({ children, onClick, full=false, outline=false, danger=false, size="md", disabled=false, style:s={}, T }: any) {
  const theme = T || BASE_T;
  const bg = danger?BASE_T.loss:outline?"transparent":theme.accent;
  const pad = size==="sm"?"7px 14px":size==="lg"?"14px 28px":"11px 20px";
  const br = theme.btnRadius || "100px";
  return (
    <button onClick={onClick} disabled={disabled} style={{background:bg,border:outline?`1.5px solid ${theme.border2}`:danger?`1.5px solid ${BASE_T.loss}`:`1.5px solid ${theme.accent}`,borderRadius:br,padding:pad,color:outline?theme.text2:"#fff",fontSize:size==="sm"?12:14,fontWeight:600,cursor:disabled?"not-allowed":"pointer",fontFamily:theme.fontFamily||BASE_T.font,width:full?"100%":"auto",opacity:disabled?0.5:1,...s}}>{children}</button>
  );
}

export function Card({ children, highlight=false, style:s={}, T }: any) {
  const theme = T || BASE_T;
  const br = theme.cardRadius || "14px";
  return <div style={{background:theme.cardBg||theme.layer1||"#fff",borderRadius:br,padding:"14px",marginBottom:10,border:`1px solid ${highlight?theme.accent+"44":theme.border}`,boxShadow:BASE_T.shadow,...s}}>{children}</div>;
}

export function BlockedScreen({ user, C }: any) {
  const T = mkTheme(C);
  const INFO: Record<string, any> = { frozen:{icon:"🧊",title:"Account Frozen",sub:"Temporarily frozen."}, hold:{icon:"⏸",title:"Account On Hold",sub:"Activity on hold."}, deactivated:{icon:"🚫",title:"Account Deactivated",sub:"Account deactivated."}, suspended:{icon:"⚠️",title:"Suspended",sub:"Account suspended."} };
  const info = INFO[user?.status]||INFO.frozen;
  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"32px 24px",textAlign:"center"}}>
      <div style={{fontSize:64,marginBottom:16}}>{info.icon}</div>
      <div style={{color:T.text1,fontSize:22,fontWeight:700,marginBottom:8}}>{info.title}</div>
      <div style={{color:T.text3,fontSize:14,lineHeight:1.7,marginBottom:20,maxWidth:280}}>{info.sub}</div>
      {user?.statusReason && <div style={{background:BASE_T.lossBg,border:`1px solid ${BASE_T.loss}44`,borderRadius:12,padding:"14px 18px",marginBottom:20,width:"100%",maxWidth:320}}><div style={{color:BASE_T.loss,fontSize:13,fontWeight:700,marginBottom:4}}>Reason</div><div style={{color:T.text2,fontSize:13,lineHeight:1.6}}>{user.statusReason}</div></div>}
      <div style={{color:T.text4,fontSize:13}}>Contact support for assistance.</div>
    </div>
  );
}
