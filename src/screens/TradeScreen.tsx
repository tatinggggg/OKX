import React, { useState } from 'react';
import { BASE_T } from '../components/Shared';
import { CoinChart, getCoinChart } from '../components/Chart';
import { SPOT_COINS } from '../constants';

export function TradeScreen({ T, user }: any) {
  const [pair, setPair]   = useState(SPOT_COINS[0]);
  const [oType, setOType] = useState("Limit");
  const [lev, setLev]     = useState(10);
  const [price, setPrice] = useState(SPOT_COINS[0].price.toString());
  const [amount, setAmount]= useState("");
  const [tTab, setTTab]   = useState("spot");
  const chartData = getCoinChart(pair.symbol, pair.price, pair.change>=0);
  const chartType = user?.settings?.chartType || "Line";

  const ob = [
    ...[8,7,6,5,4,3,2,1].map(i=>({ p:(pair.price*(1+i*0.0015)).toFixed(pair.price>100?2:4), s:(Math.random()*2+0.1).toFixed(3), sell:true })),
    ...[1,2,3,4,5,6,7,8].map(i=>({ p:(pair.price*(1-i*0.0015)).toFixed(pair.price>100?2:4), s:(Math.random()*2+0.1).toFixed(3), sell:false })),
  ];

  return (
    <div>
      <div style={{display:"flex",gap:0,borderBottom:`1px solid ${BASE_T.border}`,overflowX:"auto",background:T.cardBg||"#fff"}}>
        {[{id:"spot",l:"Spot"},{id:"margin",l:"Margin"},{id:"futures",l:"Futures"},{id:"options",l:"Options"}].map(t=>(
          <button key={t.id} onClick={()=>setTTab(t.id)} style={{flexShrink:0,background:"none",border:"none",borderBottom:`2px solid ${tTab===t.id?T.accent:"transparent"}`,padding:"12px 16px 10px",color:tTab===t.id?T.accent:BASE_T.text4,fontSize:13,fontWeight:tTab===t.id?700:400,cursor:"pointer"}}>{t.l}</button>
        ))}
      </div>
      <div style={{display:"flex",gap:0,padding:"8px 12px",overflowX:"auto",borderBottom:`1px solid ${BASE_T.border}`}}>
        {SPOT_COINS.slice(0,7).map(c=>(
          <button key={c.id} onClick={()=>{setPair(c);setPrice(c.price.toString());}} style={{flexShrink:0,background:"none",border:"none",borderBottom:`2px solid ${pair.id===c.id?T.accent:"transparent"}`,padding:"4px 10px",color:pair.id===c.id?T.accent:BASE_T.text4,fontSize:12,fontWeight:pair.id===c.id?700:400,cursor:"pointer"}}>{c.symbol}</button>
        ))}
      </div>
      <div style={{padding:"8px 12px",borderBottom:`1px solid ${BASE_T.border}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{color:BASE_T.text1,fontSize:22,fontWeight:700}}>${pair.price.toLocaleString()}</span>
          <span style={{color:pair.change>=0?BASE_T.profit:BASE_T.loss,fontSize:14,fontWeight:600,background:pair.change>=0?BASE_T.profitBg:BASE_T.lossBg,padding:"3px 10px",borderRadius:8}}>{pair.change>=0?"+":""}{pair.change}%</span>
        </div>
        <div style={{height:180,marginTop:6}}>
          <CoinChart data={chartData} chartType={chartType} up={pair.change>=0} height={180} interactive={true}/>
        </div>
      </div>
      <div style={{display:"flex"}}>
        <div style={{width:130,borderRight:`1px solid ${BASE_T.border}`,padding:"8px 10px",fontSize:11}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
            <span style={{color:BASE_T.text5}}>Price</span><span style={{color:BASE_T.text5}}>Size</span>
          </div>
          {ob.slice(0,8).map((o,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"1.5px 0"}}><span style={{color:BASE_T.loss,fontWeight:500}}>{o.p}</span><span style={{color:BASE_T.text4}}>{o.s}</span></div>)}
          <div style={{padding:"4px 0",borderTop:`1px solid ${BASE_T.border}`,borderBottom:`1px solid ${BASE_T.border}`,margin:"3px 0"}}><span style={{color:pair.change>=0?BASE_T.profit:BASE_T.loss,fontSize:12,fontWeight:700}}>${pair.price.toLocaleString()}</span></div>
          {ob.slice(8).map((o,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"1.5px 0"}}><span style={{color:BASE_T.profit,fontWeight:500}}>{o.p}</span><span style={{color:BASE_T.text4}}>{o.s}</span></div>)}
        </div>
        <div style={{flex:1,padding:"10px 12px"}}>
          <div style={{display:"flex",gap:4,marginBottom:10}}>
            {["Limit","Market","Stop"].map(t=><button key={t} onClick={()=>setOType(t)} style={{flex:1,background:oType===t?T.cardBg||"#fff":"none",border:`1px solid ${oType===t?BASE_T.border2:"transparent"}`,borderRadius:6,padding:"5px",color:oType===t?BASE_T.text1:BASE_T.text4,fontSize:11,cursor:"pointer",fontWeight:oType===t?600:400}}>{t}</button>)}
          </div>
          {tTab!=="spot"&&<div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span style={{color:BASE_T.text4,fontSize:11}}>Leverage</span><div style={{display:"flex",gap:3}}>{[5,10,20,50,100].map(l=><button key={l} onClick={()=>setLev(l)} style={{background:lev===l?T.accent:BASE_T.surface,border:`1px solid ${lev===l?T.accent:BASE_T.border}`,borderRadius:4,padding:"2px 6px",color:lev===l?"#fff":BASE_T.text4,fontSize:10,cursor:"pointer",fontWeight:lev===l?700:400}}>{l}x</button>)}</div></div>}
          <div style={{marginBottom:8}}>
            <div style={{color:BASE_T.text4,fontSize:11,marginBottom:3}}>Price (USDT)</div>
            <input value={price} onChange={e=>setPrice(e.target.value)} style={{width:"100%",background:T.cardBg||"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:8,padding:"9px 10px",color:BASE_T.text1,fontSize:13,outline:"none",boxSizing:"border-box"}}/>
          </div>
          <div style={{marginBottom:12}}>
            <div style={{color:BASE_T.text4,fontSize:11,marginBottom:3}}>Amount ({pair.symbol})</div>
            <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="0.00" style={{width:"100%",background:T.cardBg||"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:8,padding:"9px 10px",color:BASE_T.text1,fontSize:13,outline:"none",boxSizing:"border-box"}}/>
          </div>
          <div style={{display:"flex",gap:4,marginBottom:12}}>
            {["25%","50%","75%","100%"].map(p=><button key={p} style={{flex:1,background:BASE_T.surface,border:`1px solid ${BASE_T.border}`,borderRadius:6,padding:"5px",color:BASE_T.text3,fontSize:10,cursor:"pointer"}}>{p}</button>)}
          </div>
          <div style={{display:"flex",gap:8}}>
            <button style={{flex:1,background:BASE_T.profit,border:"none",borderRadius:T.btnRadius,padding:"12px",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer"}}>Buy {pair.symbol}</button>
            <button style={{flex:1,background:BASE_T.loss,border:"none",borderRadius:T.btnRadius,padding:"12px",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer"}}>Sell {pair.symbol}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
