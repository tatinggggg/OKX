import React, { useState } from 'react';
import { BASE_T, Btn } from '../components/Shared';
import { SPOT_COINS, P2P_MERCHANTS } from '../constants';

export function P2PScreen({ T, user }: any) {
  const [side, setSide]     = useState("buy");   // buy = I'm buying crypto, sell = I'm selling
  const [asset, setAsset]   = useState("USDT");
  const [currency, setCurrency] = useState("PHP");
  const [payMethod, setPayMethod] = useState("All");
  const [amount, setAmount] = useState("");
  const [amountFilter, setAmountFilter] = useState("");
  const [selectedM, setSelectedM] = useState<any>(null);
  const [orderStep, setOrderStep] = useState(0);
  const [q, setQ]           = useState("");
  const [loading, setLoading] = useState(false);

  const ASSETS = ["USDT","BTC","ETH","BNB","SOL"];
  const FIATS  = ["PHP","USD","EUR","GBP","JPY","CAD","AUD","NGN","INR","BRL","VND"];
  const ALL_METHODS = [...new Set(P2P_MERCHANTS.flatMap(m=>m.payMethods))].slice(0,8);

  const getMarketPrice = (symbol: string) => {
    const c = SPOT_COINS.find(c=>c.symbol===symbol);
    const usdPrice = c ? c.price : 1;
    // Mock conversion rate for PHP
    if (currency === "PHP") return usdPrice * 56.5;
    return usdPrice;
  };

  const merchants = P2P_MERCHANTS
    .filter(m => payMethod==="All" || m.payMethods.includes(payMethod))
    .filter(m => m.name.toLowerCase().includes(q.toLowerCase()))
    .filter(m => amountFilter ? (parseFloat(amountFilter) >= m.minOrder && parseFloat(amountFilter) <= m.maxOrder) : true)
    .map(m => {
      const base = getMarketPrice(asset);
      const rate = side==="buy"
        ? base * (1 + m.spread/100)
        : base * (1 - m.spread/100);
      return { ...m, rate: parseFloat(rate.toFixed(rate>100?2:4)) };
    })
    .sort((a,b) => side==="buy" ? a.rate-b.rate : b.rate-a.rate);

  const BADGE_COLOR: Record<string, string> = { Elite:"#7c3aed", Pro:"#0369a1", "":"" };

  if (selectedM && orderStep>0) {
    const totalUSD = amount ? (parseFloat(amount)*selectedM.rate).toFixed(2) : "0.00";
    return (
      <div style={{display:"flex",flexDirection:"column"}}>
        <div style={{background:T.cardBg||"#fff",borderBottom:`1px solid ${BASE_T.border}`,padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
          <button onClick={()=>{if(orderStep===1){setSelectedM(null);setOrderStep(0);}else{setOrderStep(s=>s-1);}}} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:BASE_T.text3,padding:0}}>←</button>
          <div style={{flex:1}}>
            <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700}}>{side==="buy"?"Buy":"Sell"} {asset}</div>
            <div style={{color:BASE_T.text4,fontSize:12}}>Step {orderStep} of 3 — {["","Enter Amount","Confirm Order","Complete"][orderStep]}</div>
          </div>
        </div>
        <div style={{height:3,background:BASE_T.border}}><div style={{height:"100%",background:T.accent,width:`${(orderStep/3)*100}%`,transition:"width 0.3s"}}/></div>
        <div style={{padding:"20px 16px",flex:1}}>
          {orderStep===1&&(
            <div>
              <div style={{background:T.cardBg||"#fff",border:`1px solid ${BASE_T.border}`,borderRadius:T.cardRadius,padding:16,marginBottom:16,boxShadow:BASE_T.shadow}}>
                <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                  <div style={{width:46,height:46,borderRadius:"50%",background:`${T.accent}18`,border:`1.5px solid ${T.accent}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>{selectedM.avatar}</div>
                  <div>
                    <div style={{display:"flex",gap:6,alignItems:"center"}}>
                      <span style={{color:BASE_T.text1,fontSize:15,fontWeight:700}}>{selectedM.name}</span>
                      {selectedM.badge&&<span style={{background:BADGE_COLOR[selectedM.badge]||T.accent,color:"#fff",fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:100}}>{selectedM.badge}</span>}
                    </div>
                    <div style={{color:BASE_T.text4,fontSize:12,marginTop:2}}>⭐ {selectedM.rating} · {selectedM.orders.toLocaleString()} orders · {selectedM.completion}%</div>
                  </div>
                </div>
                {[["Price",`${selectedM.rate.toLocaleString()} ${currency}`],["Min Order",`${currency === 'PHP' ? '₱' : '$'}${selectedM.minOrder.toLocaleString()}`],["Max Order",`${currency === 'PHP' ? '₱' : '$'}${selectedM.maxOrder.toLocaleString()}`],["Payment",selectedM.payMethods.slice(0,2).join(", ")]].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderTop:`1px solid ${BASE_T.border}`}}>
                    <span style={{color:BASE_T.text4,fontSize:13}}>{k}</span><span style={{color:BASE_T.text1,fontSize:13,fontWeight:600}}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{marginBottom:12}}>
                <div style={{color:BASE_T.text4,fontSize:12,marginBottom:5}}>Amount to {side==="buy"?"spend":"receive"} ({currency})</div>
                <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder={`${selectedM.minOrder}–${selectedM.maxOrder}`} style={{width:"100%",background:T.cardBg||"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"12px 14px",color:BASE_T.text1,fontSize:18,fontWeight:600,outline:"none",boxSizing:"border-box"}}/>
              </div>
              <div style={{background:BASE_T.surface,borderRadius:10,padding:"12px 14px",marginBottom:16}}>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                  <span style={{color:BASE_T.text4,fontSize:13}}>You {side==="buy"?"receive":"pay"}</span>
                  <span style={{color:T.accent,fontSize:16,fontWeight:700}}>{amount?(parseFloat(amount)/selectedM.rate).toFixed(asset==="USDT"?2:6):"-"} {asset}</span>
                </div>
              </div>
              <Btn T={T} onClick={()=>setOrderStep(2)} full size="lg" disabled={!amount||parseFloat(amount)<selectedM.minOrder}>Confirm Amount</Btn>
            </div>
          )}
          {orderStep===2&&(
            <div>
              <div style={{background:T.cardBg||"#fff",border:`1px solid ${BASE_T.border}`,borderRadius:T.cardRadius,padding:16,marginBottom:16,boxShadow:BASE_T.shadow}}>
                <div style={{color:BASE_T.text1,fontSize:15,fontWeight:700,marginBottom:12}}>Order Summary</div>
                {[["Merchant",selectedM.name],[side==="buy"?"You Pay":"You Receive",`${amount} ${currency}`],[side==="buy"?"You Receive":"You Pay",`${(parseFloat(amount||"0")/selectedM.rate).toFixed(asset==="USDT"?2:6)} ${asset}`],["Rate",`1 ${asset} = ${selectedM.rate.toLocaleString()} ${currency}`],["Payment",selectedM.payMethods[0]],["Time Limit","15 minutes"]].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${BASE_T.border}`}}>
                    <span style={{color:BASE_T.text4,fontSize:13}}>{k}</span><span style={{color:BASE_T.text1,fontSize:13,fontWeight:600}}>{v}</span>
                  </div>
                ))}
              </div>
              {side==="buy"&&<div style={{background:BASE_T.warnBg,border:`1px solid ${BASE_T.warn}44`,borderRadius:10,padding:"12px 14px",marginBottom:16}}><div style={{color:BASE_T.warn,fontSize:13,fontWeight:600,marginBottom:4}}>⚠ Payment Instructions</div><div style={{color:BASE_T.text3,fontSize:13,lineHeight:1.6}}>Transfer exactly <strong>{amount} {currency}</strong> to the merchant using <strong>{selectedM.payMethods[0]}</strong>. Do NOT include any crypto-related text in the payment note.</div></div>}
              {side==="sell"&&<div style={{background:BASE_T.surface,border:`1px solid ${BASE_T.border}`,borderRadius:10,padding:"12px 14px",marginBottom:16}}><div style={{color:BASE_T.text1,fontSize:13,fontWeight:600,marginBottom:4}}>Receive Payment To</div><div style={{color:BASE_T.text3,fontSize:13,lineHeight:1.6}}>The buyer will transfer <strong>{amount} {currency}</strong> to your default <strong>{selectedM.payMethods[0]}</strong> account.</div></div>}
              <Btn T={T} onClick={()=>{setLoading(true);setTimeout(()=>{setLoading(false);setOrderStep(3);},1500);}} full size="lg" disabled={loading}>{loading?"Processing…":side==="buy"?"I've Sent Payment":"Confirm Sell Order"}</Btn>
            </div>
          )}
          {orderStep===3&&(
            <div style={{textAlign:"center",padding:"20px 0"}}>
              <div style={{fontSize:64,marginBottom:16}}>✅</div>
              <div style={{color:BASE_T.text1,fontSize:20,fontWeight:700,marginBottom:8}}>Order {side==="buy"?"Placed":"Submitted"}!</div>
              <div style={{color:BASE_T.text3,fontSize:14,lineHeight:1.7,marginBottom:20,maxWidth:300,margin:"0 auto 20px"}}>{side==="buy"?"Your payment confirmation has been sent. The merchant will release crypto within 15 minutes.":"Your sell order is placed. Waiting for buyer to complete payment."}</div>
              <div style={{background:BASE_T.surface,borderRadius:12,padding:14,textAlign:"left",marginBottom:20}}>
                {[["Order ID",`ORD${Date.now().toString().slice(-8)}`],["Asset",`${(parseFloat(amount||"0")/selectedM.rate).toFixed(asset==="USDT"?2:6)} ${asset}`],["Status",side==="buy"?"Awaiting Release":"Awaiting Payment"],["Merchant",selectedM.name]].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"5px 0"}}><span style={{color:BASE_T.text4,fontSize:13}}>{k}</span><span style={{color:BASE_T.text1,fontSize:13,fontWeight:500}}>{v}</span></div>
                ))}
              </div>
              <Btn T={T} onClick={()=>{setSelectedM(null);setOrderStep(0);setAmount("");}} full>Back to P2P</Btn>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{padding:"14px 16px 0"}}>
        <div style={{color:BASE_T.text1,fontSize:20,fontWeight:700,marginBottom:12}}>P2P Marketplace</div>
        {/* Buy/Sell toggle */}
        <div style={{display:"flex",background:BASE_T.surface,borderRadius:10,padding:4,marginBottom:12}}>
          {["buy","sell"].map(s=>(
            <button key={s} onClick={()=>setSide(s)} style={{flex:1,background:side===s?T.cardBg||"#fff":"transparent",border:"none",borderRadius:8,padding:"9px",color:side===s?BASE_T.text1:BASE_T.text4,fontSize:14,fontWeight:side===s?700:400,cursor:"pointer",boxShadow:side===s?BASE_T.shadow:"none",textTransform:"capitalize"}}>{s==="buy"?"🟢 Buy":"🔴 Sell"}</button>
          ))}
        </div>
        {/* Asset selector */}
        <div style={{display:"flex",gap:6,marginBottom:10,overflowX:"auto"}}>
          {ASSETS.map(a=>(
            <button key={a} onClick={()=>setAsset(a)} style={{background:asset===a?T.accent:T.cardBg||"#fff",border:`1.5px solid ${asset===a?T.accent:BASE_T.border}`,borderRadius:100,padding:"6px 16px",color:asset===a?"#fff":BASE_T.text3,fontSize:13,fontWeight:asset===a?700:400,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{a}</button>
          ))}
        </div>
        {/* Fiat currency */}
        <div style={{display:"flex",gap:6,marginBottom:10,overflowX:"auto"}}>
          {FIATS.slice(0,6).map(f=>(
            <button key={f} onClick={()=>setCurrency(f)} style={{background:currency===f?`${T.accent}22`:"none",border:`1.5px solid ${currency===f?T.accent:BASE_T.border}`,borderRadius:8,padding:"5px 12px",color:currency===f?T.accent:BASE_T.text4,fontSize:12,fontWeight:currency===f?600:400,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{f}</button>
          ))}
        </div>
        {/* Market rate info */}
        <div style={{background:`${T.accent}12`,border:`1px solid ${T.accent}33`,borderRadius:10,padding:"10px 14px",marginBottom:10,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{color:BASE_T.text3,fontSize:13}}>Market: 1 {asset} ≈</span>
          <span style={{color:T.accent,fontSize:16,fontWeight:700}}>{getMarketPrice(asset).toLocaleString()} {currency}</span>
        </div>
        {/* Search & Filter */}
        <div style={{display:"flex",gap:8,marginBottom:8}}>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search merchant…" style={{flex:1,background:T.cardBg||"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"10px 14px",color:BASE_T.text1,fontSize:13,outline:"none",boxSizing:"border-box"}}/>
          <input value={amountFilter} onChange={e=>setAmountFilter(e.target.value)} placeholder="Amount…" type="number" style={{width:100,background:T.cardBg||"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"10px 14px",color:BASE_T.text1,fontSize:13,outline:"none",boxSizing:"border-box"}}/>
        </div>
        {/* Payment method filter */}
        <div style={{display:"flex",gap:6,paddingBottom:10,overflowX:"auto"}}>
          {["All",...ALL_METHODS].map(m=>(
            <button key={m} onClick={()=>setPayMethod(m)} style={{background:payMethod===m?T.accent:T.cardBg||"#fff",border:`1px solid ${payMethod===m?T.accent:BASE_T.border}`,borderRadius:100,padding:"5px 12px",color:payMethod===m?"#fff":BASE_T.text3,fontSize:11,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{m}</button>
          ))}
        </div>
      </div>

      {/* MERCHANT LIST */}
      <div style={{padding:"0 16px 80px"}}>
        <div style={{display:"flex",padding:"6px 0",marginBottom:4}}>
          <span style={{color:BASE_T.text4,fontSize:11,flex:2.2}}>Merchant</span>
          <span style={{color:BASE_T.text4,fontSize:11,flex:1.5,textAlign:"center"}}>Rate</span>
          <span style={{color:BASE_T.text4,fontSize:11,flex:1,textAlign:"right"}}>Limit</span>
        </div>
        {merchants.map(m=>(
          <div key={m.id} style={{background:T.cardBg||"#fff",borderRadius:T.cardRadius,padding:"14px",marginBottom:8,border:`1px solid ${BASE_T.border}`,boxShadow:BASE_T.shadow}}>
            <div style={{display:"flex",alignItems:"flex-start",gap:10}}>
              <div style={{width:40,height:40,borderRadius:"50%",background:`${T.accent}18`,border:`1.5px solid ${T.accent}33`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{m.avatar}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>
                  <span style={{color:BASE_T.text1,fontSize:14,fontWeight:700}}>{m.name}</span>
                  {m.badge&&<span style={{background:BADGE_COLOR[m.badge],color:"#fff",fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:100}}>{m.badge}</span>}
                </div>
                <div style={{color:BASE_T.text4,fontSize:11,marginTop:2}}>⭐ {m.rating} · {m.orders.toLocaleString()} orders · {m.completion}%</div>
                <div style={{display:"flex",gap:4,marginTop:5,flexWrap:"wrap"}}>
                  {m.payMethods.slice(0,3).map((p: string)=><span key={p} style={{background:BASE_T.surface,border:`1px solid ${BASE_T.border}`,borderRadius:5,padding:"2px 8px",color:BASE_T.text3,fontSize:10}}>{p}</span>)}
                </div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <div style={{color:side==="buy"?BASE_T.loss:BASE_T.profit,fontSize:15,fontWeight:700}}>{m.rate.toLocaleString()}</div>
                <div style={{color:BASE_T.text5,fontSize:10}}>{currency}/{asset}</div>
                <div style={{color:BASE_T.text4,fontSize:10,marginTop:2}}>{currency === 'PHP' ? '₱' : '$'}{m.minOrder.toLocaleString()}–{m.maxOrder>=10000?`${(m.maxOrder/1000).toFixed(0)}K`:`${m.maxOrder}`}</div>
              </div>
            </div>
            <button onClick={()=>{setSelectedM(m);setOrderStep(1);}} style={{width:"100%",marginTop:10,background:side==="buy"?T.accent:BASE_T.loss,border:"none",borderRadius:T.btnRadius,padding:"10px",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer"}}>{side==="buy"?`Buy ${asset}`:`Sell ${asset}`}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
