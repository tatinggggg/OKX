import React from 'react';
import { BASE_T, Divider, CoinIcon } from '../components/Shared';

export function HomeScreen({ T, C, user, coins, news, onLogoTap, onCoinSelect, onWithdraw, onDeposit }: any) {
  return (
    <div style={{paddingBottom:4}}>
      <div style={{padding:"14px 16px 10px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}} onClick={onLogoTap}>
          <div style={{width:34,height:34,background:T.accent,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:12,color:"#fff",overflow:"hidden"}}>
            {C?.logoImage?<img src={C.logoImage} alt="logo" style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span>{C?.logoText||"OKX"}</span>}
          </div>
          <span style={{color:BASE_T.text1,fontWeight:700,fontSize:20,fontFamily:T.fontFamily}}>{C?.appName||"OKX"}</span>
        </div>
        <div style={{display:"flex",gap:18,alignItems:"center"}}>
          <button style={{background:"none",border:"none",cursor:"pointer",fontSize:20,padding:0}}>🔔</button>
          <div style={{width:34,height:34,borderRadius:"50%",background:BASE_T.surface,border:`1.5px solid ${BASE_T.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,cursor:"pointer"}} onClick={()=>window.location.hash = `/user/${user?.id}/profile`}>{user?.avatarEmoji||"👤"}</div>
        </div>
      </div>
      {C?.showAnnouncement&&<div style={{margin:"0 16px 12px",background:`${T.accent}18`,border:`1px solid ${T.accent}44`,borderRadius:10,padding:"10px 14px",display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:14}}>📢</span><span style={{color:BASE_T.text3,fontSize:13,flex:1}}>{C.announcement}</span><span style={{color:T.accent,fontSize:13}}>→</span></div>}
      <div style={{margin:"0 16px 16px",background:T.cardBg||"#fff",borderRadius:T.cardRadius,padding:"20px",boxShadow:BASE_T.shadowMd}}>
        <div style={{color:BASE_T.text4,fontSize:13,fontWeight:500,marginBottom:4}}>Total Balance ({user?.settings?.currency||"USD"})</div>
        <div style={{color:BASE_T.text1,fontSize:32,fontWeight:700,letterSpacing:"-1px",lineHeight:1.1}}>${user?.totalBalance||"0.00"}</div>
        <div style={{display:"flex",gap:8,marginTop:6,marginBottom:18}}><span style={{color:BASE_T.profit,fontSize:14,fontWeight:600}}>+2.41%</span><span style={{color:BASE_T.profit,fontSize:13}}>+$1,290.44</span></div>
        <div style={{display:"flex",gap:8}}>
          {[{l:"Deposit",i:"↓",a:onDeposit,en:C?.depositEnabled},{l:"Withdraw",i:"↑",a:onWithdraw,en:C?.withdrawEnabled},{l:"Transfer",i:"⇄",a:null,en:true},{l:"More",i:"···",a:null,en:true}].map(a=>(
            <button key={a.l} onClick={a.a||undefined} style={{flex:1,background:BASE_T.surface,border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"10px 0",cursor:a.en?"pointer":"not-allowed",display:"flex",flexDirection:"column",alignItems:"center",gap:4,opacity:a.en?1:0.4}}>
              <span style={{color:BASE_T.text1,fontSize:16,fontWeight:600}}>{a.i}</span><span style={{color:BASE_T.text4,fontSize:11}}>{a.l}</span>
            </button>
          ))}
        </div>
      </div>
      {C?.showFeaturedBanner&&<div style={{margin:"0 16px 16px",background:`linear-gradient(135deg,${T.accent}22,${T.cardBg||"#fff"})`,border:`1px solid ${T.accent}33`,borderRadius:T.cardRadius,padding:16}}><div style={{color:T.accent,fontSize:12,fontWeight:700,marginBottom:6,textTransform:"uppercase"}}>🔥 Limited Time</div><div style={{color:BASE_T.text1,fontSize:15,fontWeight:600}}>{C.featuredBanner}</div><button style={{marginTop:12,background:T.accent,border:"none",borderRadius:T.btnRadius,padding:"8px 20px",color:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"}}>Trade Now</button></div>}
      <div style={{padding:"0 16px 16px"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}><span style={{color:BASE_T.text1,fontSize:16,fontWeight:700}}>Market</span><span style={{color:T.accent,fontSize:13,fontWeight:500}}>See all →</span></div>
        {coins.slice(0,4).map((coin: any,i: number)=>(
          <div key={coin.id}>
            <div onClick={()=>onCoinSelect(coin)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 0",cursor:"pointer"}}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <CoinIcon coin={coin} size={38}/>
                <div><div style={{color:BASE_T.text1,fontSize:15,fontWeight:600}}>{coin.symbol}</div><div style={{color:BASE_T.text4,fontSize:12,marginTop:1}}>Vol {coin.vol||coin.volume}</div></div>
              </div>
              <div style={{textAlign:"right",minWidth:78}}>
                <div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>${typeof coin.price==="number"?coin.price.toLocaleString():coin.price}</div>
                <div style={{color:coin.change>0||coin.up?BASE_T.profit:BASE_T.loss,fontSize:12,fontWeight:600,background:coin.change>0||coin.up?BASE_T.profitBg:BASE_T.lossBg,padding:"2px 7px",borderRadius:5,display:"inline-block",marginTop:2}}>{typeof coin.change==="number"?(coin.change>0?"+":"")+coin.change.toFixed(2)+"%":coin.change}</div>
              </div>
            </div>
            {i<3&&<Divider/>}
          </div>
        ))}
      </div>
      {C?.showNews&&news.length>0&&(
        <div style={{padding:"0 16px 16px"}}>
          <Divider/><div style={{display:"flex",justifyContent:"space-between",margin:"16px 0 12px"}}><span style={{color:BASE_T.text1,fontSize:16,fontWeight:700}}>News</span><span style={{color:T.accent,fontSize:13}}>More →</span></div>
          {news.map((n: any,i: number)=>(
            <div key={n.id}>
              <div style={{padding:"10px 0",display:"flex",gap:12}}>
                <div style={{flex:1}}><div style={{color:BASE_T.text2,fontSize:14,lineHeight:1.5,fontWeight:500}}>{n.title}</div><div style={{display:"flex",gap:8,marginTop:5}}><span style={{color:BASE_T.text4,fontSize:12}}>{n.source}</span><span style={{color:BASE_T.border}}>·</span><span style={{color:BASE_T.text4,fontSize:12}}>{n.time}</span></div></div>
                <div style={{width:52,height:52,background:BASE_T.surface,borderRadius:10,flexShrink:0,border:`1px solid ${BASE_T.border}`}}/>
              </div>
              {i<news.length-1&&<Divider/>}
            </div>
          ))}
        </div>
      )}
      {C?.showFooter&&<div style={{padding:"8px 16px 4px",textAlign:"center"}}><div style={{color:BASE_T.text5,fontSize:12}}>{C.footerText}</div></div>}
    </div>
  );
}
