import React, { useState, useEffect } from 'react';
import { BASE_T, Btn } from '../components/Shared';
import { QRCode } from '../components/QRCode';
import { SPOT_COINS, COIN_NETWORKS } from '../constants';
import { genAddr, genPrivKey } from '../lib/crypto';

export function DepositModal({ T, onClose, user, setUser, users, setUsers, db, token }: any) {
  const [coin, setCoin]     = useState(SPOT_COINS[0]);
  const [network, setNetwork] = useState<any>(null);
  const [gen, setGen]       = useState(false);
  const [copied, setCopied] = useState(false);
  
  useEffect(()=>{ if(coin)setNetwork((COIN_NETWORKS[coin.symbol]||[])[0]||null); },[coin]);
  const asset = user?.assets?.find((a: any)=>a.symbol===coin.symbol);
  const addr  = asset?.address||"";

  const generateAddr = async () => {
    if(!network)return; setGen(true);
    const a=genAddr(coin.symbol,network.id), pk=genPrivKey();
    const newAssets=(user?.assets||[]).map((x: any)=>x.symbol===coin.symbol?{...x,address:a,privKey:pk,network:network.id}:x);
    if(!newAssets.find((x: any)=>x.symbol===coin.symbol)) newAssets.push({symbol:coin.symbol,balance:"0.0000",balanceUSD:"0.00",address:a,privKey:pk,network:network.id});
    const u={...user,assets:newAssets}; setUser(u);
    const upd=(users||[]).map((x: any)=>x.id===u.id?u:x); setUsers(upd);
    localStorage.setItem("users",JSON.stringify(upd));
    setGen(false);
  };

  return (
    <div style={{position:"absolute",inset:0,background:BASE_T.bg,zIndex:300,display:"flex",flexDirection:"column"}}>
      <div style={{background:T.cardBg||"#fff",borderBottom:`1px solid ${BASE_T.border}`,padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
        <button onClick={onClose} style={{background:"none",border:"none",color:BASE_T.text3,fontSize:22,cursor:"pointer",padding:0}}>←</button>
        <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700}}>Deposit</div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}}>
          {SPOT_COINS.map(c=><button key={c.id} onClick={()=>setCoin(c)} style={{background:coin.id===c.id?T.accent:T.cardBg||"#fff",border:`1.5px solid ${coin.id===c.id?T.accent:BASE_T.border}`,borderRadius:100,padding:"6px 14px",color:coin.id===c.id?"#fff":BASE_T.text2,fontSize:13,fontWeight:coin.id===c.id?600:400,cursor:"pointer"}}>{c.symbol}</button>)}
        </div>
        {COIN_NETWORKS[coin.symbol]&&(
          <div style={{marginBottom:16}}>
            <div style={{color:BASE_T.text4,fontSize:12,fontWeight:500,marginBottom:8}}>Network</div>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {COIN_NETWORKS[coin.symbol].map(n=>(
                <div key={n.id} onClick={()=>setNetwork(n)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"11px 14px",borderRadius:10,background:network?.id===n.id?`${T.accent}18`:BASE_T.surface,border:`1.5px solid ${network?.id===n.id?T.accent:BASE_T.border}`,cursor:"pointer"}}>
                  <div><div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>{n.short}</div><div style={{color:BASE_T.text4,fontSize:12}}>{n.label}</div></div>
                  {network?.id===n.id&&<span style={{color:T.accent,fontSize:16,fontWeight:700}}>✓</span>}
                </div>
              ))}
            </div>
          </div>
        )}
        {addr&&network?(
          <>
            <div style={{textAlign:"center",marginBottom:16}}><QRCode data={addr} size={180}/><div style={{color:BASE_T.text4,fontSize:12,marginTop:8}}>{coin.symbol} · {network.short}</div></div>
            <div style={{background:T.cardBg||"#fff",border:`1px solid ${BASE_T.border}`,borderRadius:12,padding:14,marginBottom:14}}>
              <div style={{color:BASE_T.text4,fontSize:12,marginBottom:6}}>Address ({network.short})</div>
              <div style={{color:BASE_T.text1,fontSize:11,fontWeight:500,wordBreak:"break-all",lineHeight:1.6,fontFamily:"monospace"}}>{addr}</div>
              <button onClick={()=>{navigator.clipboard?.writeText(addr).catch(()=>{});setCopied(true);setTimeout(()=>setCopied(false),2000);}} style={{marginTop:10,width:"100%",background:copied?BASE_T.profitBg:BASE_T.surface,border:`1px solid ${copied?BASE_T.profit:BASE_T.border}`,borderRadius:100,padding:"9px",color:copied?BASE_T.profit:BASE_T.text3,fontSize:13,fontWeight:600,cursor:"pointer"}}>{copied?"✓ Copied!":"Copy Address"}</button>
            </div>
          </>
        ):(
          <div style={{textAlign:"center",padding:"20px 0"}}>
            <div style={{fontSize:48,marginBottom:12}}>🔑</div>
            <div style={{color:BASE_T.text2,fontSize:15,fontWeight:600,marginBottom:8}}>No Address Yet</div>
            <div style={{color:BASE_T.text4,fontSize:13,lineHeight:1.7,marginBottom:16}}>Generate a {coin.symbol} deposit address.</div>
            <Btn T={T} onClick={generateAddr} disabled={!network||gen} size="lg">{gen?"Generating…":`Generate ${coin.symbol} Address`}</Btn>
          </div>
        )}
        <div style={{background:`${BASE_T.loss}10`,border:`1px solid ${BASE_T.loss}33`,borderRadius:10,padding:"12px 14px"}}>
          <div style={{color:BASE_T.loss,fontSize:13,fontWeight:600,marginBottom:4}}>⚠ Warning</div>
          <div style={{color:BASE_T.text3,fontSize:13,lineHeight:1.6}}>Only send <strong>{coin.symbol}</strong> via <strong>{network?.short||"selected network"}</strong>. Wrong network = permanent loss.</div>
        </div>
      </div>
    </div>
  );
}

export function WithdrawalModal({ T, onClose, user }: any) {
  const [method, setMethod] = useState<any>(null);
  const [step, setStep]     = useState(0);
  const [coin, setCoin]     = useState(SPOT_COINS[0]);
  const [network, setNetwork] = useState<any>(null);
  const [addr, setAddr]     = useState("");
  const [amount, setAmount] = useState("");
  const [code, setCode]     = useState("");
  const [addingBank, setAddingBank] = useState(false);
  const [newBank, setNewBank] = useState({ name: "", account: "", routing: "" });
  
  useEffect(()=>{ if(coin)setNetwork((COIN_NETWORKS[coin.symbol]||[])[0]||null); },[coin]);
  
  const WD: Record<string, any> = { crypto:{label:"Crypto",icon:"⛓",steps:["Coin & Network","Address","Amount","Review","Verify","Done"]}, bank:{label:"Bank Wire",icon:"🏦",steps:["Bank Account","Amount","Review","Verify","Done"]}, p2p:{label:"P2P",icon:"🤝",steps:["Setup","Merchant","Instructions","Mark Paid","Done"]} };
  const m = method?WD[method]:null;
  const isLast = m&&step===m.steps.length-1;
  const asset = user?.assets?.find((a: any)=>a.symbol===coin.symbol);

  const renderStep = () => {
    if(method==="bank"){
      if(addingBank) {
        return (
          <div>
            <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700,marginBottom:16}}>Add Bank Account</div>
            <div style={{marginBottom:12}}>
              <div style={{color:BASE_T.text4,fontSize:12,marginBottom:5}}>Bank Name</div>
              <input value={newBank.name} onChange={e=>setNewBank({...newBank, name: e.target.value})} placeholder="e.g. Chase Bank" style={{width:"100%",background:T.cardBg||"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"11px 14px",color:BASE_T.text1,fontSize:14,outline:"none",boxSizing:"border-box"}}/>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{color:BASE_T.text4,fontSize:12,marginBottom:5}}>Account Number</div>
              <input value={newBank.account} onChange={e=>setNewBank({...newBank, account: e.target.value})} placeholder="Account Number" style={{width:"100%",background:T.cardBg||"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"11px 14px",color:BASE_T.text1,fontSize:14,outline:"none",boxSizing:"border-box"}}/>
            </div>
            <div style={{marginBottom:20}}>
              <div style={{color:BASE_T.text4,fontSize:12,marginBottom:5}}>Routing Number</div>
              <input value={newBank.routing} onChange={e=>setNewBank({...newBank, routing: e.target.value})} placeholder="Routing Number" style={{width:"100%",background:T.cardBg||"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"11px 14px",color:BASE_T.text1,fontSize:14,outline:"none",boxSizing:"border-box"}}/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <Btn T={T} onClick={()=>setAddingBank(false)} full outline>Cancel</Btn>
              <Btn T={T} onClick={()=>{
                if(newBank.name && newBank.account) {
                  setAddr(`${newBank.name} ****${newBank.account.slice(-4)}`);
                  setAddingBank(false);
                  setStep(1);
                }
              }} full>Add Account</Btn>
            </div>
          </div>
        );
      }
      if(step===0) return (<div><div style={{color:BASE_T.text4,fontSize:12,marginBottom:8}}>Select Bank Account</div><div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:14}}>{["Chase Bank ****1234", "Bank of America ****5678", "+ Add New Bank Account"].map((b,i)=><div key={i} onClick={()=>{if(i===2){setAddingBank(true)}else{setAddr(b);setStep(1);}}} style={{display:"flex",alignItems:"center",gap:10,padding:16,borderRadius:10,background:addr===b?`${T.accent}18`:T.cardBg||"#fff",border:`1.5px solid ${addr===b?T.accent:BASE_T.border}`,cursor:"pointer"}}><div style={{flex:1}}><div style={{color:i===2?T.accent:BASE_T.text1,fontSize:14,fontWeight:600}}>{b}</div></div>{addr===b&&<span style={{color:T.accent,fontWeight:700}}>✓</span>}</div>)}</div></div>);
      if(step===1) return (<div><div style={{color:BASE_T.text4,fontSize:12,marginBottom:5}}>Amount (USD)</div><input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="0.00" style={{width:"100%",background:T.cardBg||"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"11px 14px",color:BASE_T.text1,fontSize:18,fontWeight:600,outline:"none",boxSizing:"border-box",marginBottom:10}}/><div style={{display:"flex",gap:6,marginBottom:12}}>{["25%","50%","75%","Max"].map(p=><button key={p} style={{flex:1,background:BASE_T.surface,border:`1px solid ${BASE_T.border}`,borderRadius:8,padding:"7px",color:BASE_T.text3,fontSize:12,cursor:"pointer"}}>{p}</button>)}</div><div style={{background:BASE_T.surface,borderRadius:10,padding:"12px 14px"}}>{[["Fee","$25.00"],["Processing","1–3 Business Days"]].map(([k,v])=><div key={k} style={{display:"flex",justifyContent:"space-between",padding:"4px 0"}}><span style={{color:BASE_T.text4,fontSize:13}}>{k}</span><span style={{color:BASE_T.text1,fontSize:13,fontWeight:500}}>{v}</span></div>)}</div></div>);
      if(step===2) return (<div style={{background:T.cardBg||"#fff",border:`1px solid ${BASE_T.border}`,borderRadius:T.cardRadius,padding:16}}>{[["Method","Bank Wire"],["Account",addr||"Not set"],["Amount",`$${amount}`]].map(([k,v])=><div key={k} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${BASE_T.border}`}}><span style={{color:BASE_T.text4,fontSize:13}}>{k}</span><span style={{color:BASE_T.text1,fontSize:13,fontWeight:500,maxWidth:200,textAlign:"right",wordBreak:"break-all"}}>{v}</span></div>)}</div>);
      if(step===3) return (<div style={{textAlign:"center",padding:"16px 0"}}><div style={{fontSize:48,marginBottom:12}}>📧</div><div style={{color:BASE_T.text2,fontSize:14,marginBottom:16}}>Code sent to {user?.email}</div><input value={code} onChange={e=>setCode(e.target.value)} placeholder="6-digit code" style={{width:"100%",background:T.cardBg||"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"11px 14px",color:BASE_T.text1,fontSize:18,textAlign:"center",outline:"none",boxSizing:"border-box"}}/></div>);
      if(step===4) return (<div style={{textAlign:"center",padding:"20px 0"}}><div style={{fontSize:64,marginBottom:16}}>✅</div><div style={{color:BASE_T.text1,fontSize:20,fontWeight:700,marginBottom:8}}>Withdrawal Submitted!</div><div style={{color:BASE_T.text3,fontSize:14,lineHeight:1.6}}>${amount} via Bank Wire to {addr}</div></div>);
    }
    if(method==="crypto"){
      if(step===0) return (<div><div style={{color:BASE_T.text4,fontSize:12,marginBottom:8}}>Select Coin</div><div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:14}}>{SPOT_COINS.slice(0,6).map(c=><div key={c.id} onClick={()=>setCoin(c)} style={{display:"flex",alignItems:"center",gap:10,padding:12,borderRadius:10,background:coin.id===c.id?`${T.accent}18`:BASE_T.surface,border:`1.5px solid ${coin.id===c.id?T.accent:BASE_T.border}`,cursor:"pointer"}}><div style={{flex:1}}><div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>{c.symbol}</div><div style={{color:BASE_T.text4,fontSize:12}}>Bal: {asset?.balance||"0"}</div></div>{coin.id===c.id&&<span style={{color:T.accent,fontWeight:700}}>✓</span>}</div>)}</div><div style={{color:BASE_T.text4,fontSize:12,marginBottom:8}}>Network</div><div style={{display:"flex",flexDirection:"column",gap:6}}>{(COIN_NETWORKS[coin.symbol]||[]).map(n=><div key={n.id} onClick={()=>setNetwork(n)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"11px 14px",borderRadius:10,background:network?.id===n.id?`${T.accent}18`:BASE_T.surface,border:`1.5px solid ${network?.id===n.id?T.accent:BASE_T.border}`,cursor:"pointer"}}><div><div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>{n.short}</div><div style={{color:BASE_T.text4,fontSize:12}}>{n.label}</div></div>{network?.id===n.id&&<span style={{color:T.accent,fontWeight:700}}>✓</span>}</div>)}</div></div>);
      if(step===1) return (<div><div style={{color:BASE_T.text4,fontSize:12,marginBottom:5}}>To Address ({network?.short})</div><input value={addr} onChange={e=>setAddr(e.target.value)} placeholder="Recipient address" style={{width:"100%",background:"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"11px 14px",color:BASE_T.text1,fontSize:13,outline:"none",boxSizing:"border-box",fontFamily:"monospace",marginBottom:12}}/><div style={{background:`${BASE_T.loss}10`,border:`1px solid ${BASE_T.loss}33`,borderRadius:10,padding:"12px 14px"}}><div style={{color:BASE_T.loss,fontSize:13,fontWeight:600,marginBottom:4}}>⚠ Warning</div><div style={{color:BASE_T.text3,fontSize:13}}>Wrong network = permanent loss of funds.</div></div></div>);
      if(step===2) return (<div><div style={{color:BASE_T.text4,fontSize:12,marginBottom:5}}>Amount ({coin.symbol})</div><input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="0.000" style={{width:"100%",background:"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"11px 14px",color:BASE_T.text1,fontSize:18,fontWeight:600,outline:"none",boxSizing:"border-box",marginBottom:10}}/><div style={{display:"flex",gap:6,marginBottom:12}}>{["25%","50%","75%","Max"].map(p=><button key={p} style={{flex:1,background:BASE_T.surface,border:`1px solid ${BASE_T.border}`,borderRadius:8,padding:"7px",color:BASE_T.text3,fontSize:12,cursor:"pointer"}}>{p}</button>)}</div><div style={{background:BASE_T.surface,borderRadius:10,padding:"12px 14px"}}>{[["Network Fee","~0.0005"],["Min Amount","0.001"],["Processing","10–30 min"]].map(([k,v])=><div key={k} style={{display:"flex",justifyContent:"space-between",padding:"4px 0"}}><span style={{color:BASE_T.text4,fontSize:13}}>{k}</span><span style={{color:BASE_T.text1,fontSize:13,fontWeight:500}}>{v}</span></div>)}</div></div>);
      if(step===3) return (<div style={{background:"#fff",border:`1px solid ${BASE_T.border}`,borderRadius:T.cardRadius,padding:16}}>{[["Coin",coin.symbol],["Network",network?.short||"—"],["Address",addr||"Not set"],["Amount",`${amount} ${coin.symbol}`]].map(([k,v])=><div key={k} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${BASE_T.border}`}}><span style={{color:BASE_T.text4,fontSize:13}}>{k}</span><span style={{color:BASE_T.text1,fontSize:13,fontWeight:500,maxWidth:200,textAlign:"right",wordBreak:"break-all"}}>{v}</span></div>)}</div>);
      if(step===4) return (<div style={{textAlign:"center",padding:"16px 0"}}><div style={{fontSize:48,marginBottom:12}}>📧</div><div style={{color:BASE_T.text2,fontSize:14,marginBottom:16}}>Code sent to {user?.email}</div><input value={code} onChange={e=>setCode(e.target.value)} placeholder="6-digit code" style={{width:"100%",background:"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"11px 14px",color:BASE_T.text1,fontSize:18,textAlign:"center",outline:"none",boxSizing:"border-box"}}/></div>);
      if(step===5) return (<div style={{textAlign:"center",padding:"20px 0"}}><div style={{fontSize:64,marginBottom:16}}>✅</div><div style={{color:BASE_T.text1,fontSize:20,fontWeight:700,marginBottom:8}}>Withdrawal Submitted!</div><div style={{color:BASE_T.text3,fontSize:14,lineHeight:1.6}}>{amount} {coin.symbol} via {network?.short}</div></div>);
    }
    return <div style={{textAlign:"center",padding:"40px 0",color:BASE_T.text4}}>Step {step+1}: {m?.steps[step]}</div>;
  };

  return (
    <div style={{position:"absolute",inset:0,background:BASE_T.bg,zIndex:300,display:"flex",flexDirection:"column"}}>
      <div style={{background:T.cardBg||"#fff",borderBottom:`1px solid ${BASE_T.border}`,padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
        <button onClick={()=>{if(!method)onClose();else if(step>0)setStep(s=>s-1);else{setMethod(null);setStep(0);}}} style={{background:"none",border:"none",color:BASE_T.text3,fontSize:22,cursor:"pointer",padding:0}}>←</button>
        <div style={{flex:1}}><div style={{color:BASE_T.text1,fontSize:16,fontWeight:700}}>{m?.label||"Withdraw"}</div>{m&&<div style={{color:BASE_T.text4,fontSize:12}}>Step {step+1}/{m.steps.length}: {m.steps[step]}</div>}</div>
      </div>
      {m&&<div style={{height:3,background:BASE_T.border}}><div style={{height:"100%",background:T.accent,width:`${((step+1)/m.steps.length)*100}%`,transition:"width 0.3s"}}/></div>}
      <div style={{flex:1,overflowY:"auto",padding:"20px 16px"}}>
        {!method?(
          <div>
            <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700,marginBottom:4}}>Select Method</div>
            <div style={{color:BASE_T.text4,fontSize:13,marginBottom:16}}>Choose how to withdraw funds</div>
            {Object.entries(WD).map(([key,wm])=>(
              <div key={key} onClick={()=>{setMethod(key);setStep(0);}} style={{background:T.cardBg||"#fff",borderRadius:T.cardRadius,padding:18,marginBottom:10,cursor:"pointer",border:`1.5px solid ${BASE_T.border}`,boxShadow:BASE_T.shadow,display:"flex",alignItems:"center",gap:14}}>
                <div style={{width:46,height:46,borderRadius:12,background:`${T.accent}18`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>{wm.icon}</div>
                <div style={{flex:1}}><div style={{color:BASE_T.text1,fontSize:15,fontWeight:600}}>{wm.label}</div><div style={{color:BASE_T.text4,fontSize:13,marginTop:2}}>{wm.steps.length} steps</div></div>
                <span style={{color:BASE_T.text4,fontSize:20}}>›</span>
              </div>
            ))}
          </div>
        ):renderStep()}
      </div>
      {method && !addingBank && (
        <div style={{padding:"12px 16px 20px",background:T.cardBg||"#fff",borderTop:`1px solid ${BASE_T.border}`}}>
          <Btn T={T} onClick={()=>{isLast?onClose():setStep(s=>s+1);}} full size="lg">{isLast?"Done":step===m.steps.length-2?"Confirm":"Continue"}</Btn>
        </div>
      )}
    </div>
  );
}
