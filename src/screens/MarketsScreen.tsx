import React, { useState } from 'react';
import { BASE_T, Divider, CoinIcon } from '../components/Shared';
import { CoinChart, getCoinChart } from '../components/Chart';
import { SPOT_COINS, DEFI_COINS, NFT_COLLECTIONS, FUTURES_PAIRS, OPTIONS_DATA } from '../constants';

export function MarketsScreen({ T, user, onCoinSelect }: any) {
  const [mTab, setMTab] = useState("spot");
  const [q, setQ]       = useState("");
  const [selected, setSelected] = useState<any>(null);
  const chartType = user?.settings?.chartType || "Line";

  const TABS = [{id:"spot",label:"Spot"},{id:"futures",label:"Futures"},{id:"defi",label:"DeFi"},{id:"nft",label:"NFT"},{id:"options",label:"Options"}];

  const spotFiltered = SPOT_COINS.filter(c=>c.symbol.toLowerCase().includes(q.toLowerCase())||c.name.toLowerCase().includes(q.toLowerCase()));
  const defiFiltered = DEFI_COINS.filter(c=>c.symbol.toLowerCase().includes(q.toLowerCase())||c.name.toLowerCase().includes(q.toLowerCase()));

  if (selected && (mTab==="spot"||mTab==="defi")) {
    const chartData = getCoinChart(selected.symbol, selected.price, selected.change>=0);
    return (
      <div style={{display:"flex",flexDirection:"column"}}>
        <div style={{background:T.cardBg||"#fff",borderBottom:`1px solid ${BASE_T.border}`,padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
          <button onClick={()=>setSelected(null)} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:BASE_T.text3,padding:0}}>←</button>
          <div style={{flex:1}}>
            <span style={{color:BASE_T.text1,fontSize:16,fontWeight:700}}>{selected.symbol}/USDT</span>
            <span style={{marginLeft:10,color:selected.change>=0?BASE_T.profit:BASE_T.loss,fontSize:13,fontWeight:600,background:selected.change>=0?BASE_T.profitBg:BASE_T.lossBg,padding:"2px 8px",borderRadius:6}}>{selected.change>=0?"+":""}{selected.change}%</span>
          </div>
          <span style={{color:BASE_T.text1,fontSize:18,fontWeight:700}}>${selected.price.toLocaleString()}</span>
        </div>
        <div style={{padding:"0 16px 12px"}}>
          <div style={{background:T.cardBg||"#fff",borderRadius:T.cardRadius,border:`1px solid ${BASE_T.border}`,marginTop:12,padding:"12px 4px",boxShadow:BASE_T.shadow}}>
            <div style={{padding:"0 12px 8px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",gap:4}}>
                {["1H","4H","1D","1W","1M"].map((p,i)=>(
                  <button key={p} style={{background:i===2?T.accent:"none",border:`1px solid ${i===2?T.accent:BASE_T.border}`,borderRadius:100,padding:"4px 10px",color:i===2?"#fff":BASE_T.text4,fontSize:11,cursor:"pointer",fontWeight:i===2?600:400}}>{p}</button>
                ))}
              </div>
              <span style={{color:BASE_T.text4,fontSize:11}}>{chartType}</span>
            </div>
            <CoinChart data={chartData} chartType={chartType} color={selected.color} up={selected.change>=0} height={180} interactive={true}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:12}}>
            {[["24h High",`$${(selected.price*1.035).toFixed(selected.price>100?2:4)}`],["24h Low",`$${(selected.price*0.965).toFixed(selected.price>100?2:4)}`],["Volume",selected.vol],["Market Cap",selected.mcap]].map(([k,v])=>(
              <div key={k} style={{background:BASE_T.surface,borderRadius:10,padding:"10px 12px"}}>
                <div style={{color:BASE_T.text4,fontSize:11}}>{k}</div>
                <div style={{color:BASE_T.text1,fontSize:14,fontWeight:600,marginTop:3}}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:10,marginTop:12}}>
            <button style={{flex:1,background:BASE_T.profit,border:"none",borderRadius:T.btnRadius,padding:"13px",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer"}}>Buy {selected.symbol}</button>
            <button style={{flex:1,background:BASE_T.loss,border:"none",borderRadius:T.btnRadius,padding:"13px",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer"}}>Sell {selected.symbol}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{padding:"14px 16px 8px"}}>
        <div style={{color:BASE_T.text1,fontSize:20,fontWeight:700,marginBottom:10}}>Markets</div>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search…" style={{width:"100%",background:T.cardBg||"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:12,padding:"10px 14px",color:BASE_T.text1,fontSize:14,outline:"none",boxSizing:"border-box",fontFamily:T.fontFamily||BASE_T.font,marginBottom:10}}/>
        <div style={{display:"flex",gap:0,borderBottom:`1px solid ${BASE_T.border}`}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>{setMTab(t.id);setQ("");setSelected(null);}} style={{flex:1,background:"none",border:"none",borderBottom:`2px solid ${mTab===t.id?T.accent:"transparent"}`,padding:"8px 4px 7px",color:mTab===t.id?T.accent:BASE_T.text4,fontSize:12,fontWeight:mTab===t.id?700:400,cursor:"pointer",whiteSpace:"nowrap"}}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{padding:"0 16px"}}>
        {mTab==="spot"&&(
          <div>
            <div style={{display:"flex",padding:"6px 0",marginBottom:4}}>
              <span style={{color:BASE_T.text4,fontSize:11,flex:2.5}}>Asset</span>
              <span style={{color:BASE_T.text4,fontSize:11,flex:1.8,textAlign:"right"}}>Price</span>
              <span style={{color:BASE_T.text4,fontSize:11,flex:1,textAlign:"right"}}>24h</span>
            </div>
            {spotFiltered.map((c,i)=>(
              <div key={c.id} onClick={()=>{setSelected(c);if(onCoinSelect)onCoinSelect(c);}} style={{display:"flex",alignItems:"center",padding:"11px 0",cursor:"pointer",borderBottom:`1px solid ${BASE_T.border}`}}>
                <div style={{display:"flex",alignItems:"center",gap:10,flex:2.5}}>
                  <CoinIcon coin={c} size={34}/><div><div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>{c.symbol}</div><div style={{color:BASE_T.text4,fontSize:11}}>{c.name}</div></div>
                </div>
                <div style={{flex:1.8,textAlign:"right"}}><div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>${c.price.toLocaleString()}</div><div style={{color:BASE_T.text4,fontSize:11}}>Vol {c.vol}</div></div>
                <div style={{flex:1,textAlign:"right"}}><span style={{color:c.change>=0?BASE_T.profit:BASE_T.loss,fontSize:12,fontWeight:600,background:c.change>=0?BASE_T.profitBg:BASE_T.lossBg,padding:"2px 7px",borderRadius:100}}>{c.change>=0?"+":""}{c.change}%</span></div>
              </div>
            ))}
          </div>
        )}

        {mTab==="futures"&&(
          <div>
            <div style={{display:"flex",padding:"6px 0",marginBottom:4}}>
              <span style={{color:BASE_T.text4,fontSize:11,flex:2}}>Contract</span>
              <span style={{color:BASE_T.text4,fontSize:11,flex:1.5,textAlign:"right"}}>Price</span>
              <span style={{color:BASE_T.text4,fontSize:11,flex:1,textAlign:"right"}}>Fund.</span>
            </div>
            {FUTURES_PAIRS.map((f,i)=>(
              <div key={f.symbol} style={{padding:"12px 0",borderBottom:`1px solid ${BASE_T.border}`}}>
                <div style={{display:"flex",alignItems:"center"}}>
                  <div style={{flex:2}}>
                    <div style={{color:BASE_T.text1,fontSize:14,fontWeight:700}}>{f.symbol}</div>
                    <div style={{display:"flex",gap:6,marginTop:3}}>
                      <span style={{background:BASE_T.surface,borderRadius:4,padding:"2px 6px",color:BASE_T.text4,fontSize:10}}>Perp</span>
                      <span style={{color:BASE_T.text4,fontSize:11}}>OI: {f.oi}</span>
                    </div>
                  </div>
                  <div style={{flex:1.5,textAlign:"right"}}>
                    <div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>${f.price.toLocaleString()}</div>
                    <div style={{color:f.change>=0?BASE_T.profit:BASE_T.loss,fontSize:12,fontWeight:600}}>{f.change>=0?"+":""}{f.change}%</div>
                  </div>
                  <div style={{flex:1,textAlign:"right"}}>
                    <div style={{color:parseFloat(f.funding)>=0?BASE_T.profit:BASE_T.loss,fontSize:12,fontWeight:600}}>{f.funding}</div>
                    <div style={{color:BASE_T.text4,fontSize:10}}>8h rate</div>
                  </div>
                </div>
                <div style={{marginTop:8,height:50}}>
                  <CoinChart data={getCoinChart(f.base,f.price,f.change>=0)} chartType="Line" up={f.change>=0} height={50}/>
                </div>
              </div>
            ))}
          </div>
        )}

        {mTab==="defi"&&(
          <div>
            <div style={{background:`${T.accent}10`,border:`1px solid ${T.accent}33`,borderRadius:10,padding:"10px 14px",marginBottom:12}}>
              <div style={{color:BASE_T.text1,fontSize:13,fontWeight:600}}>🔗 DeFi Market</div>
              <div style={{color:BASE_T.text4,fontSize:12,marginTop:2}}>Decentralized Finance tokens by TVL and volume</div>
            </div>
            {defiFiltered.map((c,i)=>(
              <div key={c.id} onClick={()=>setSelected(c)} style={{display:"flex",alignItems:"center",padding:"11px 0",cursor:"pointer",borderBottom:`1px solid ${BASE_T.border}`}}>
                <div style={{display:"flex",alignItems:"center",gap:10,flex:2.5}}>
                  <CoinIcon coin={c} size={34}/><div><div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>{c.symbol}</div><div style={{color:BASE_T.text4,fontSize:11}}>{c.name}</div></div>
                </div>
                <div style={{width:60,height:28}}>
                  <CoinChart data={getCoinChart(c.symbol,c.price,c.change>=0)} chartType="Line" up={c.change>=0} height={28}/>
                </div>
                <div style={{flex:1.5,textAlign:"right"}}>
                  <div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>${c.price.toLocaleString()}</div>
                  <span style={{color:c.change>=0?BASE_T.profit:BASE_T.loss,fontSize:11,fontWeight:600}}>{c.change>=0?"+":""}{c.change}%</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {mTab==="nft"&&(
          <div>
            <div style={{background:"#FF007A10",border:"1px solid #FF007A33",borderRadius:10,padding:"10px 14px",marginBottom:12}}>
              <div style={{color:BASE_T.text1,fontSize:13,fontWeight:600}}>🎨 NFT Collections</div>
              <div style={{color:BASE_T.text4,fontSize:12,marginTop:2}}>Floor prices in ETH · Tap to view</div>
            </div>
            {NFT_COLLECTIONS.map((c,i)=>(
              <div key={c.id} style={{padding:"12px 0",borderBottom:`1px solid ${BASE_T.border}`}}>
                <div style={{display:"flex",alignItems:"center"}}>
                  <div style={{width:44,height:44,borderRadius:12,background:`${c.color}22`,border:`1.5px solid ${c.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0,marginRight:12}}>{c.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{color:BASE_T.text1,fontSize:14,fontWeight:700}}>{c.name}</div>
                    <div style={{display:"flex",gap:8,marginTop:3}}>
                      <span style={{color:BASE_T.text4,fontSize:11}}>Items: {c.items}</span>
                      <span style={{color:BASE_T.text4,fontSize:11}}>Owners: {c.owners}</span>
                    </div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{color:BASE_T.text1,fontSize:15,fontWeight:700}}>{c.floor} ETH</div>
                    <div style={{color:c.change>=0?BASE_T.profit:BASE_T.loss,fontSize:12,fontWeight:600}}>{c.change>=0?"+":""}{c.change}%</div>
                    <div style={{color:BASE_T.text4,fontSize:10,marginTop:1}}>24h Vol: {c.vol24h}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {mTab==="options"&&(
          <div>
            <div style={{background:"#7c3aed10",border:"1px solid #7c3aed33",borderRadius:10,padding:"10px 14px",marginBottom:12}}>
              <div style={{color:BASE_T.text1,fontSize:13,fontWeight:600}}>📊 Options Market</div>
              <div style={{color:BASE_T.text4,fontSize:12,marginTop:2}}>European-style options on BTC, ETH, SOL</div>
            </div>
            <div style={{display:"flex",padding:"6px 0",marginBottom:4}}>
              {["Contract","Type","Strike","Mark","IV","Delta"].map(h=><span key={h} style={{flex:1,color:BASE_T.text4,fontSize:10,textAlign:h==="Contract"?"left":"right"}}>{h}</span>)}
            </div>
            {OPTIONS_DATA.map((o,i)=>(
              <div key={o.symbol} style={{padding:"10px 0",borderBottom:`1px solid ${BASE_T.border}`}}>
                <div style={{display:"flex",alignItems:"center"}}>
                  <div style={{flex:1}}>
                    <div style={{color:BASE_T.text1,fontSize:11,fontWeight:600}}>{o.symbol}</div>
                    <div style={{color:BASE_T.text4,fontSize:10}}>{o.expiry}</div>
                  </div>
                  <div style={{flex:1,textAlign:"right"}}><span style={{background:o.type==="Call"?BASE_T.profitBg:BASE_T.lossBg,color:o.type==="Call"?BASE_T.profit:BASE_T.loss,fontSize:10,fontWeight:700,padding:"2px 6px",borderRadius:4}}>{o.type}</span></div>
                  <div style={{flex:1,textAlign:"right",color:BASE_T.text1,fontSize:12,fontWeight:600}}>${o.strike.toLocaleString()}</div>
                  <div style={{flex:1,textAlign:"right",color:BASE_T.text2,fontSize:12,fontWeight:500}}>{o.mark}</div>
                  <div style={{flex:1,textAlign:"right",color:BASE_T.text3,fontSize:12}}>{o.iv}</div>
                  <div style={{flex:1,textAlign:"right",color:parseFloat(o.delta)>0?BASE_T.profit:BASE_T.loss,fontSize:12,fontWeight:600}}>{o.delta}</div>
                </div>
                <div style={{color:BASE_T.text4,fontSize:10,marginTop:4}}>OI: {o.oi} contracts</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
