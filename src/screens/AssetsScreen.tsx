import React, { useState } from 'react';
import { BASE_T, Divider, CoinIcon } from '../components/Shared';
import { SPOT_COINS } from '../constants';

export function AssetsScreen({ T, user, onWithdraw, onDeposit }: any) {
  const [hide, setHide] = useState(false);
  return (
    <div style={{padding:"14px 16px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <div style={{color:BASE_T.text1,fontSize:20,fontWeight:700}}>Assets</div>
        <button onClick={()=>setHide(!hide)} style={{background:"none",border:"none",cursor:"pointer",fontSize:20}}>{hide?"👁":"🙈"}</button>
      </div>
      <div style={{background:T.cardBg||"#fff",borderRadius:T.cardRadius,padding:"20px",marginBottom:16,boxShadow:BASE_T.shadowMd}}>
        <div style={{color:BASE_T.text4,fontSize:13,marginBottom:4}}>Total Assets (USD)</div>
        <div style={{color:BASE_T.text1,fontSize:32,fontWeight:700,letterSpacing:"-1px",marginBottom:10}}>{hide?"••••••••":`$${user?.totalBalance||"0.00"}`}</div>
        <div style={{display:"flex",gap:8}}>
          <button onClick={onDeposit} style={{flex:1,background:T.accent,border:"none",borderRadius:T.btnRadius,padding:"11px",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer"}}>Deposit</button>
          <button onClick={onWithdraw} style={{flex:1,background:"transparent",border:`2px solid ${BASE_T.border2}`,borderRadius:T.btnRadius,padding:"11px",color:BASE_T.text1,fontSize:14,fontWeight:600,cursor:"pointer"}}>Withdraw</button>
        </div>
      </div>
      <div style={{color:BASE_T.text4,fontSize:13,fontWeight:600,marginBottom:10}}>My Holdings</div>
      <div style={{background:T.cardBg||"#fff",borderRadius:T.cardRadius,boxShadow:BASE_T.shadow}}>
        {(user?.assets?.length>0?user.assets:SPOT_COINS.slice(0,6).map(c=>({...c,balance:"0.0000",balanceUSD:"0.00"}))).map((h: any,i: number)=>{
          const coin=SPOT_COINS.find(c=>c.symbol===h.symbol)||h;
          return (
            <div key={h.symbol||i}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 14px"}}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <CoinIcon coin={coin} size={38}/>
                  <div><div style={{color:BASE_T.text1,fontSize:15,fontWeight:600}}>{coin.symbol}</div><div style={{color:BASE_T.text4,fontSize:12,marginTop:1}}>{hide?"••••":(h.balance||"0.0000")} {coin.symbol}</div></div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{color:BASE_T.text1,fontSize:15,fontWeight:600}}>{hide?"••••":`$${h.balanceUSD||"0.00"}`}</div>
                  <div style={{color:coin.change>=0?BASE_T.profit:BASE_T.loss,fontSize:12,marginTop:1}}>{typeof coin.change==="number"?(coin.change>=0?"+":"")+coin.change+"%":coin.change}</div>
                </div>
              </div>
              {i<5&&<Divider/>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
