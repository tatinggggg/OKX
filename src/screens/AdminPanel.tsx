import React, { useState, useRef, useEffect } from 'react';
import { BASE_T, mkTheme, Card, Btn, Toggle, StatusBadge, CoinIcon, Divider } from '../components/Shared';
import { QRCode } from '../components/QRCode';
import { DEFAULT_CONFIG, FONTS, BTN_RADII, CARD_RADII, SPOT_COINS, COIN_NETWORKS } from '../constants';
import { genAddr, genPrivKey } from '../lib/crypto';
import { supabase } from '../lib/supabase';

export function AdminPanel({ config, setConfig, news, setNews, users, setUsers, onClose, showToast, terms, setTerms, db, supabaseConfig, setSupabaseConfig }: any) {
  const T = mkTheme(config);
  const [aTab, setATab] = useState("design");
  const [editUser, setEditUser] = useState<any>(null);
  const [editNews, setEditNews] = useState<any>(null);
  const [editAssetUser, setEditAssetUser] = useState<any>(null);
  const [newUser, setNewUser] = useState({ fullName:"", email:"", phone:"", password:"", role:"user", status:"active", kycLevel:"0" });
  const [newNews, setNewNews] = useState({ title:"", time:"Just now", source:"OKX Blog" });
  const [customTables, setCustomTables] = useState<any[]>([]);
  const [newTable, setNewTable] = useState({ name:"", columns:"id,name,value" });
  const [activeTable, setActiveTable] = useState<any>(null);
  const [newRow, setNewRow] = useState<any>({});
  const [localSb, setLocalSb] = useState(supabaseConfig||{ url:"", anonKey:"", serviceKey:"" });
  const [sbStatus, setSbStatus] = useState("");
  const [logoPreview, setLogoPreview] = useState(config.logoImage||null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  useEffect(()=>{ 
    const t = localStorage.getItem("custom_tables");
    if (t) setCustomTables(JSON.parse(t));
  },[]);

  const saveTables = async (t: any) => { setCustomTables(t); localStorage.setItem("custom_tables",JSON.stringify(t)); };
  const saveUsers  = async (u: any) => { setUsers(u); localStorage.setItem("users",JSON.stringify(u)); };

  const TABS = [
    {id:"design",    l:"🎨 Design"},
    {id:"supabase",  l:"🔌 Database"},
    {id:"users",     l:"👥 Users"},
    {id:"assets",    l:"💰 Assets"},
    {id:"tables",    l:"🗄 Tables"},
    {id:"terms",     l:"📜 Terms"},
    {id:"news",      l:"📰 News"},
    {id:"config",    l:"⚙️ Config"},
  ];

  const lbl  = (t: string) => <div style={{color:BASE_T.text4,fontSize:12,marginBottom:5,fontWeight:500}}>{t}</div>;
  const inp  = (val: string, fn: any, ph="") => <input value={val} onChange={e=>fn(e.target.value)} placeholder={ph} style={{width:"100%",background:BASE_T.layer2,border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"10px 12px",color:BASE_T.text1,fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:10}}/>;
  const sel  = (val: string, fn: any, opts: any[]) => <select value={val} onChange={e=>fn(e.target.value)} style={{width:"100%",background:BASE_T.layer2,border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"10px 12px",color:BASE_T.text1,fontSize:13,outline:"none",marginBottom:10}}>{opts.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select>;

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const b64 = ev.target?.result as string;
      setLogoPreview(b64);
      setConfig({...config, logoImage:b64});
    };
    reader.readAsDataURL(file);
  };

  const saveConfig = async () => {
    localStorage.setItem("app_config",JSON.stringify(config));
    if (supabase) {
      await supabase.from('app_config').upsert({ id: 1, config });
    }
    showToast("Design saved and synced!");
  };

  return (
    <div style={{position:"absolute",inset:0,background:BASE_T.bg,zIndex:500,display:"flex",flexDirection:"column"}}>
      <div style={{background:"#fff",borderBottom:`1px solid ${BASE_T.border}`,padding:"14px 16px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div><div style={{color:BASE_T.text1,fontSize:17,fontWeight:700}}>🛡 Admin Panel</div><div style={{color:BASE_T.text4,fontSize:12}}>Full Control Dashboard</div></div>
        <Btn T={T} onClick={onClose} outline size="sm">Exit</Btn>
      </div>
      <div style={{display:"flex",overflowX:"auto",background:"#fff",borderBottom:`1px solid ${BASE_T.border}`,padding:"0 8px"}}>
        {TABS.map(t=><button key={t.id} onClick={()=>setATab(t.id)} style={{background:"none",border:"none",borderBottom:`2px solid ${aTab===t.id?T.accent:"transparent"}`,padding:"10px 10px 8px",color:aTab===t.id?T.accent:BASE_T.text4,fontSize:11,fontWeight:aTab===t.id?700:400,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{t.l}</button>)}
      </div>
      <div style={{flex:1,overflowY:"auto",padding:16}}>

        {/* ── DESIGN / APPEARANCE ── */}
        {aTab==="design"&&(
          <div>
            <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700,marginBottom:4}}>Design & Appearance</div>
            <div style={{color:BASE_T.text4,fontSize:13,marginBottom:14}}>Logo, colors, typography, and component styles</div>

            {/* LIVE PREVIEW */}
            <div style={{marginBottom: 24}}>
              <div style={{color:BASE_T.text4,fontSize:12,marginBottom:8,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Live App Preview</div>
              <div style={{
                background: T.bg || BASE_T.bg,
                borderRadius: 24,
                border: `6px solid ${BASE_T.border}`,
                overflow: "hidden",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                fontFamily: T.fontFamily || BASE_T.font,
                color: BASE_T.text1,
                position: "relative",
              }}>
                {/* Header */}
                <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${BASE_T.border}` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, background: T.accent, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                      {logoPreview ? <img src={logoPreview} alt="logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ color: "#fff", fontWeight: 900, fontSize: 12 }}>{config.logoText || "OKX"}</span>}
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>{config.appName || "OKX"}</span>
                  </div>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: T.accent2, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 14 }}>👤</div>
                </div>

                {/* Body */}
                <div style={{ padding: 20 }}>
                  <div style={{ color: BASE_T.text3, fontSize: 13, marginBottom: 4 }}>Total Balance</div>
                  <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 20 }}>$12,345.67</div>
                  
                  <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
                    <button style={{ flex: 1, background: T.accent, color: "#fff", border: "none", borderRadius: T.btnRadius, padding: "12px", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: T.fontFamily }}>Deposit</button>
                    <button style={{ flex: 1, background: "transparent", color: T.accent, border: `1.5px solid ${T.accent}`, borderRadius: T.btnRadius, padding: "12px", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: T.fontFamily }}>Withdraw</button>
                  </div>

                  <div style={{ background: T.cardBg || "#fff", borderRadius: T.cardRadius, padding: 16, boxShadow: BASE_T.shadow }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#F7931A", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: "bold" }}>₿</div>
                        <span style={{ fontWeight: 700 }}>BTC/USDT</span>
                      </div>
                      <span style={{ color: BASE_T.profit, fontWeight: 600, background: `${BASE_T.profit}15`, padding: "4px 8px", borderRadius: 6, fontSize: 12 }}>+2.45%</span>
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>$64,230.00</div>
                    <div style={{ color: BASE_T.text3, fontSize: 13 }}>Vol 1.2B</div>
                  </div>
                </div>
              </div>
            </div>

            {/* LOGO UPLOAD */}
            <Card T={T}>
              <div style={{fontWeight:700,color:BASE_T.text1,fontSize:14,marginBottom:12}}>Logo</div>
              <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:12}}>
                <div style={{width:60,height:60,background:T.accent,borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",flexShrink:0,cursor:"pointer"}} onClick={()=>logoInputRef.current?.click()}>
                  {logoPreview?<img src={logoPreview} alt="logo" style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{color:"#fff",fontWeight:900,fontSize:16}}>{config.logoText||"OKX"}</span>}
                </div>
                <div>
                  <div style={{color:BASE_T.text1,fontSize:14,fontWeight:600,marginBottom:4}}>App Logo</div>
                  <div style={{color:BASE_T.text4,fontSize:12,marginBottom:8}}>Upload photo or use text/emoji</div>
                  <input ref={logoInputRef} type="file" accept="image/*" onChange={handleLogoUpload} style={{display:"none"}}/>
                  <div style={{display:"flex",gap:8}}>
                    <Btn T={T} onClick={()=>logoInputRef.current?.click()} size="sm">Upload Photo</Btn>
                    {logoPreview&&<Btn T={T} onClick={()=>{setLogoPreview(null);setConfig({...config,logoImage:null});}} size="sm" outline>Remove</Btn>}
                  </div>
                </div>
              </div>
              {lbl("Logo Text (fallback)")}
              {inp(config.logoText, (v: string)=>setConfig({...config,logoText:v}))}
              {lbl("App Name")}
              {inp(config.appName, (v: string)=>setConfig({...config,appName:v}))}
            </Card>

            {/* COLORS */}
            <Card T={T}>
              <div style={{fontWeight:700,color:BASE_T.text1,fontSize:14,marginBottom:12}}>Colors</div>
              {[["Primary Color (Accent)","primaryColor"],["Secondary Color","secondaryColor"],["Background","bgColor"],["Card Background","cardBg"]].map(([label,key])=>(
                <div key={key} style={{marginBottom:14}}>
                  {lbl(label)}
                  <div style={{display:"flex",gap:8,alignItems:"center"}}>
                    <input type="color" value={(config as any)[key]||"#5cb800"} onChange={e=>setConfig({...config,[key]:e.target.value})} style={{width:44,height:36,borderRadius:8,border:`1px solid ${BASE_T.border}`,cursor:"pointer",padding:2,flexShrink:0}}/>
                    <input value={(config as any)[key]||""} onChange={e=>setConfig({...config,[key]:e.target.value})} style={{flex:1,background:BASE_T.layer2,border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"9px 12px",color:BASE_T.text1,fontSize:13,outline:"none"}}/>
                    <div style={{width:36,height:36,borderRadius:8,background:(config as any)[key]||"#5cb800",border:`1px solid ${BASE_T.border}`,flexShrink:0}}/>
                  </div>
                </div>
              ))}
            </Card>

            {/* TYPOGRAPHY */}
            <Card T={T}>
              <div style={{fontWeight:700,color:BASE_T.text1,fontSize:14,marginBottom:12}}>Typography</div>
              {lbl("Font Family")}
              <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:10}}>
                {FONTS.map(f=>(
                  <div key={f} onClick={()=>setConfig({...config,fontFamily:f})} style={{padding:"10px 14px",borderRadius:10,background:config.fontFamily===f?`${T.accent}18`:BASE_T.surface,border:`1.5px solid ${config.fontFamily===f?T.accent:BASE_T.border}`,cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{fontSize:16,fontFamily:f,color:BASE_T.text1}}>{f.replace(/'.+?'/,"").replace(/,.*$/,"").trim()||"Font"}</span>
                    <span style={{fontSize:12,fontFamily:f,color:BASE_T.text3}}>AaBbCc 0123</span>
                    {config.fontFamily===f&&<span style={{color:T.accent,fontWeight:700}}>✓</span>}
                  </div>
                ))}
              </div>
            </Card>

            {/* BUTTON & CARD STYLES */}
            <Card T={T}>
              <div style={{fontWeight:700,color:BASE_T.text1,fontSize:14,marginBottom:12}}>Component Design</div>
              <div style={{marginBottom:14}}>
                <div style={{color:BASE_T.text4,fontSize:12,marginBottom:8}}>Button Shape</div>
                <div style={{display:"flex",gap:8}}>
                  {BTN_RADII.map(r=>(
                    <div key={r.val} onClick={()=>setConfig({...config,btnRadius:r.val})} style={{flex:1,padding:"10px",borderRadius:r.val,background:config.btnRadius===r.val?T.accent:BASE_T.surface,border:`1.5px solid ${config.btnRadius===r.val?T.accent:BASE_T.border}`,cursor:"pointer",textAlign:"center",color:config.btnRadius===r.val?"#fff":BASE_T.text3,fontSize:13,fontWeight:config.btnRadius===r.val?700:400}}>
                      {r.label}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{marginBottom:14}}>
                <div style={{color:BASE_T.text4,fontSize:12,marginBottom:8}}>Card Radius</div>
                <div style={{display:"flex",gap:8}}>
                  {CARD_RADII.map(r=>(
                    <div key={r.val} onClick={()=>setConfig({...config,cardRadius:r.val})} style={{flex:1,padding:"12px",borderRadius:r.val,background:config.cardRadius===r.val?`${T.accent}18`:BASE_T.surface,border:`1.5px solid ${config.cardRadius===r.val?T.accent:BASE_T.border}`,cursor:"pointer",textAlign:"center",color:config.cardRadius===r.val?T.accent:BASE_T.text3,fontSize:13,fontWeight:config.cardRadius===r.val?700:400}}>
                      {r.label}
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* FOOTER & VISIBILITY */}
            <Card T={T}>
              <div style={{fontWeight:700,color:BASE_T.text1,fontSize:14,marginBottom:12}}>Visibility & Footer</div>
              <Toggle T={T} label="Show Announcement" val={config.showAnnouncement} onChange={(v: boolean)=>setConfig({...config,showAnnouncement:v})}/>
              <Divider/><Toggle T={T} label="Show Featured Banner" val={config.showFeaturedBanner} onChange={(v: boolean)=>setConfig({...config,showFeaturedBanner:v})}/>
              <Divider/><Toggle T={T} label="Show News Section" val={config.showNews} onChange={(v: boolean)=>setConfig({...config,showNews:v})}/>
              <Divider/><Toggle T={T} label="Show Footer" val={config.showFooter} onChange={(v: boolean)=>setConfig({...config,showFooter:v})}/>
              {lbl("Footer Text")}{inp(config.footerText,(v: string)=>setConfig({...config,footerText:v}))}
            </Card>

            <Btn T={T} onClick={saveConfig} full>💾 Save All Design Settings</Btn>
          </div>
        )}

        {/* ── SUPABASE ── */}
        {aTab==="supabase"&&(
          <div>
            <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700,marginBottom:14}}>Database Configuration</div>
            <Card T={T}>
              {lbl("Project URL")}
              {inp(localSb.url,(v: string)=>setLocalSb({...localSb,url:v}),"https://xxx.supabase.co")}
              {lbl("Anon / Public Key")}
              {inp(localSb.anonKey,(v: string)=>setLocalSb({...localSb,anonKey:v}),"eyJ...")}
              {lbl("Service Role Key")}
              {inp(localSb.serviceKey,(v: string)=>setLocalSb({...localSb,serviceKey:v}),"eyJ...")}
              <div style={{display:"flex",gap:8}}>
                <Btn T={T} onClick={async()=>{ setSbStatus("Testing…"); if(!supabase){setSbStatus("❌ Invalid");return;} const {error} = await supabase.from("users").select("id").limit(1); setSbStatus(error?`❌ ${error.message}`:"✅ Connected!"); }} outline>Test</Btn>
                <Btn T={T} onClick={async()=>{ setSupabaseConfig(localSb); localStorage.setItem("supabase_config",JSON.stringify(localSb)); showToast("Saved!"); }}>Save</Btn>
              </div>
              {sbStatus&&<div style={{color:sbStatus.startsWith("✅")?BASE_T.profit:BASE_T.loss,fontSize:13,marginTop:10,fontWeight:500}}>{sbStatus}</div>}
            </Card>
            <Card T={T}>
              <div style={{fontWeight:700,color:BASE_T.text1,fontSize:14,marginBottom:12}}>SQL Schema</div>
              <div style={{background:"#0d0d0f",borderRadius:10,padding:14,overflowX:"auto"}}>
                <pre style={{color:"#a8ff78",fontSize:10,fontFamily:"monospace",margin:0,lineHeight:1.7,whiteSpace:"pre-wrap"}}>{`-- Users, assets, transactions tables
-- See SETUP.md for full SQL schema`}</pre>
              </div>
            </Card>
          </div>
        )}

        {/* ── USERS ── */}
        {aTab==="users"&&(
          <div>
            <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700,marginBottom:14}}>User Management</div>
            {users.map((u: any)=>(
              <Card key={u.id} T={T}>
                {editUser?.id===u.id?(
                  <div>
                    <div style={{color:T.accent,fontSize:14,fontWeight:700,marginBottom:12}}>Edit: {u.fullName}</div>
                    {lbl("Full Name")}{inp(editUser.fullName,(v: string)=>setEditUser({...editUser,fullName:v}))}
                    {lbl("Email")}{inp(editUser.email,(v: string)=>setEditUser({...editUser,email:v}))}
                    {lbl("Phone")}{inp(editUser.phone||"",(v: string)=>setEditUser({...editUser,phone:v}))}
                    {lbl("Role")}{sel(editUser.role,(v: string)=>setEditUser({...editUser,role:v}),[["user","User"],["admin","Admin"],["moderator","Moderator"]])}
                    {lbl("KYC Level")}{sel(editUser.kycLevel||"0",(v: string)=>setEditUser({...editUser,kycLevel:v}),[["0","L0 Unverified"],["1","L1 Basic"],["2","L2 Verified"],["3","L3 Advanced"]])}
                    {lbl("Status")}{sel(editUser.status||"active",(v: string)=>setEditUser({...editUser,status:v}),[["active","Active"],["frozen","Frozen"],["hold","On Hold"],["deactivated","Deactivated"],["suspended","Suspended"]])}
                    {lbl("Status Reason")}
                    <textarea value={editUser.statusReason||""} onChange={e=>setEditUser({...editUser,statusReason:e.target.value})} rows={2} style={{width:"100%",background:BASE_T.layer2,border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"10px 12px",color:BASE_T.text1,fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:10,resize:"vertical"}}/>
                    {lbl("Total Balance (USD)")}{inp(editUser.totalBalance||"0.00",(v: string)=>setEditUser({...editUser,totalBalance:v}))}
                    <div style={{display:"flex",gap:8}}>
                      <Btn T={T} onClick={async ()=>{
                        const updatedUsers = users.map((x: any)=>x.id===editUser.id?editUser:x);
                        saveUsers(updatedUsers);
                        if (supabase && editUser.id) {
                          await supabase.from('users').update({
                            full_name: editUser.fullName,
                            role: editUser.role,
                            status: editUser.status,
                            status_reason: editUser.statusReason,
                            kyc_level: editUser.kycLevel,
                            total_balance: editUser.totalBalance
                          }).eq('id', editUser.id);
                        }
                        setEditUser(null);
                        showToast("User updated!");
                      }} style={{flex:1}}>Save</Btn>
                      <Btn T={T} onClick={()=>setEditUser(null)} outline style={{flex:1}}>Cancel</Btn>
                    </div>
                  </div>
                ):(
                  <div>
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                      <div style={{width:40,height:40,borderRadius:"50%",background:BASE_T.surface,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>{u.avatarEmoji||"👤"}</div>
                      <div style={{flex:1}}><div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>{u.fullName}</div><div style={{color:BASE_T.text4,fontSize:12}}>{u.email}</div></div>
                      <StatusBadge status={u.status||"active"}/>
                    </div>
                    {u.statusReason&&<div style={{background:BASE_T.lossBg,border:`1px solid ${BASE_T.loss}33`,borderRadius:8,padding:"8px 12px",marginBottom:8}}><span style={{color:BASE_T.loss,fontSize:12}}>Reason: {u.statusReason}</span></div>}
                    <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                      <Btn T={T} onClick={()=>setEditUser({...u})} size="sm">Edit</Btn>
                      <Btn T={T} onClick={()=>{saveUsers(users.map((x: any)=>x.id===u.id?{...x,status:"frozen",statusReason:"Frozen by admin"}:x));showToast("Frozen!");}} size="sm" outline>🧊 Freeze</Btn>
                      <Btn T={T} onClick={()=>{saveUsers(users.map((x: any)=>x.id===u.id?{...x,status:"hold"}:x));showToast("On Hold!");}} size="sm" outline>⏸ Hold</Btn>
                      <Btn T={T} onClick={()=>{saveUsers(users.map((x: any)=>x.id===u.id?{...x,status:"active",statusReason:""}:x));showToast("Activated!");}} size="sm" outline>✓ Activate</Btn>
                      <Btn T={T} onClick={()=>{if(window.confirm("Delete?"))saveUsers(users.filter((x: any)=>x.id!==u.id));showToast("Deleted","error");}} size="sm" danger>Delete</Btn>
                    </div>
                  </div>
                )}
              </Card>
            ))}
            {!users.length&&<div style={{textAlign:"center",padding:"32px 0",color:BASE_T.text4}}>No users yet. Register via the app.</div>}
            <Card T={T} highlight>
              <div style={{color:T.accent,fontSize:14,fontWeight:700,marginBottom:12}}>+ Add User</div>
              {lbl("Full Name")}{inp(newUser.fullName,(v: string)=>setNewUser({...newUser,fullName:v}),"Full Name")}
              {lbl("Email")}{inp(newUser.email,(v: string)=>setNewUser({...newUser,email:v}),"email@example.com")}
              {lbl("Phone")}{inp(newUser.phone,(v: string)=>setNewUser({...newUser,phone:v}),"+1 555 000 0000")}
              {lbl("Temp Password")}{inp(newUser.password,(v: string)=>setNewUser({...newUser,password:v}),"password")}
              {lbl("Role")}{sel(newUser.role,(v: string)=>setNewUser({...newUser,role:v}),[["user","User"],["admin","Admin"]])}
              <Btn T={T} onClick={async()=>{
                if(!newUser.email||!newUser.password){showToast("Email and password required","error");return;}
                const u={...newUser,id:`usr_${Date.now()}`,emailVerified:true,status:"active",joined:new Date().toLocaleDateString(),settings:{currency:"USD",chartType:"Line"},assets:[],totalBalance:"0.00",createdAt:new Date().toISOString()};
                await saveUsers([...users,u]);
                setNewUser({fullName:"",email:"",phone:"",password:"",role:"user",status:"active",kycLevel:"0"});
                showToast("User created!");
              }} full>Create User</Btn>
            </Card>
          </div>
        )}

        {/* ── ASSETS ── */}
        {aTab==="assets"&&(
          <div>
            <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700,marginBottom:14}}>User Assets & Addresses</div>
            {!editAssetUser?(
              <div>
                <div style={{color:BASE_T.text4,fontSize:13,marginBottom:12}}>Select a user:</div>
                {users.map((u: any)=>(
                  <div key={u.id} onClick={()=>setEditAssetUser(u)} style={{display:"flex",alignItems:"center",gap:12,padding:14,background:"#fff",borderRadius:T.cardRadius,border:`1px solid ${BASE_T.border}`,marginBottom:8,cursor:"pointer",boxShadow:BASE_T.shadow}}>
                    <span style={{fontSize:22}}>{u.avatarEmoji||"👤"}</span>
                    <div style={{flex:1}}><div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>{u.fullName}</div><div style={{color:BASE_T.text4,fontSize:12}}>{u.email}</div></div>
                    <div style={{textAlign:"right"}}><div style={{color:BASE_T.text1,fontSize:13,fontWeight:600}}>${u.totalBalance||"0.00"}</div></div>
                    <span style={{color:BASE_T.text4,fontSize:20}}>›</span>
                  </div>
                ))}
              </div>
            ):(
              <div>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
                  <button onClick={()=>setEditAssetUser(null)} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:BASE_T.text3,padding:0}}>←</button>
                  <div><div style={{color:BASE_T.text1,fontSize:16,fontWeight:700}}>{editAssetUser.fullName}</div><div style={{color:BASE_T.text4,fontSize:12}}>{editAssetUser.email}</div></div>
                </div>
                <Card T={T}>
                  {lbl("Total Balance (USD)")}
                  <input value={editAssetUser.totalBalance||"0.00"} onChange={e=>{const u={...editAssetUser,totalBalance:e.target.value};setEditAssetUser(u);saveUsers(users.map((x: any)=>x.id===u.id?u:x));}} style={{width:"100%",background:BASE_T.layer2,border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"10px 12px",color:BASE_T.text1,fontSize:18,fontWeight:700,outline:"none",boxSizing:"border-box",marginBottom:10}}/>
                  <Btn T={T} onClick={()=>showToast("Balance updated!")} size="sm">Save</Btn>
                </Card>
                {SPOT_COINS.map(coin=>{
                  const asset=(editAssetUser.assets||[]).find((a: any)=>a.symbol===coin.symbol)||{symbol:coin.symbol,balance:"0.0000",balanceUSD:"0.00",address:"",privKey:"",network:""};
                  return (
                    <Card key={coin.symbol} T={T}>
                      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                        <CoinIcon coin={coin} size={28}/><div style={{flex:1}}><div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>{coin.symbol}</div></div>
                      </div>
                      <div style={{display:"flex",gap:8,marginBottom:8}}>
                        <div style={{flex:1}}>{lbl("Balance")}<input value={asset.balance} onChange={e=>{const newA=(editAssetUser.assets||[]).map((a: any)=>a.symbol===coin.symbol?{...a,balance:e.target.value}:a);if(!newA.find((a: any)=>a.symbol===coin.symbol))newA.push({...asset,balance:e.target.value});const u={...editAssetUser,assets:newA};setEditAssetUser(u);saveUsers(users.map((x: any)=>x.id===u.id?u:x));}} style={{width:"100%",background:BASE_T.layer2,border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"9px 12px",color:BASE_T.text1,fontSize:13,outline:"none",boxSizing:"border-box"}}/></div>
                        <div style={{flex:1}}>{lbl("USD")}<input value={asset.balanceUSD} onChange={e=>{const newA=(editAssetUser.assets||[]).map((a: any)=>a.symbol===coin.symbol?{...a,balanceUSD:e.target.value}:a);if(!newA.find((a: any)=>a.symbol===coin.symbol))newA.push({...asset,balanceUSD:e.target.value});const u={...editAssetUser,assets:newA};setEditAssetUser(u);saveUsers(users.map((x: any)=>x.id===u.id?u:x));}} style={{width:"100%",background:BASE_T.layer2,border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"9px 12px",color:BASE_T.text1,fontSize:13,outline:"none",boxSizing:"border-box"}}/></div>
                      </div>
                      {lbl("Deposit Address")}
                      <input value={asset.address} onChange={e=>{const newA=(editAssetUser.assets||[]).map((a: any)=>a.symbol===coin.symbol?{...a,address:e.target.value}:a);if(!newA.find((a: any)=>a.symbol===coin.symbol))newA.push({...asset,address:e.target.value});const u={...editAssetUser,assets:newA};setEditAssetUser(u);saveUsers(users.map((x: any)=>x.id===u.id?u:x));}} placeholder="Enter or generate" style={{width:"100%",background:BASE_T.layer2,border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"9px 12px",color:BASE_T.text1,fontSize:11,outline:"none",boxSizing:"border-box",fontFamily:"monospace",marginBottom:8}}/>
                      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8}}>
                        {(COIN_NETWORKS[coin.symbol]||[{id:`${coin.symbol.toLowerCase()}-main`,short:"Mainnet", label: "Mainnet"}]).map(n=>(
                          <button key={n.id} onClick={async()=>{
                            const a=genAddr(coin.symbol,n.id),pk=genPrivKey();
                            const newA=(editAssetUser.assets||[]).map((x: any)=>x.symbol===coin.symbol?{...x,address:a,privKey:pk,network:n.id}:x);
                            if(!newA.find((x: any)=>x.symbol===coin.symbol))newA.push({symbol:coin.symbol,balance:"0.0000",balanceUSD:"0.00",address:a,privKey:pk,network:n.id});
                            const u={...editAssetUser,assets:newA};setEditAssetUser(u);saveUsers(users.map((x: any)=>x.id===u.id?u:x));
                            showToast(`${coin.symbol} ${n.short} address generated!`);
                          }} style={{background:BASE_T.surface,border:`1px solid ${BASE_T.border}`,borderRadius:100,padding:"4px 12px",color:BASE_T.text2,fontSize:11,cursor:"pointer"}}>⚡ {n.short}</button>
                        ))}
                      </div>
                      {asset.address&&<QRCode data={asset.address} size={120}/>}
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── TABLES ── */}
        {aTab==="tables"&&(
          <div>
            <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700,marginBottom:14}}>Custom Tables</div>
            {!activeTable?(
              <>
                {customTables.map((table,ti)=>(
                  <Card key={table.name} T={T}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                      <div><div style={{color:BASE_T.text1,fontSize:14,fontWeight:700}}>🗄 {table.name}</div><div style={{color:BASE_T.text4,fontSize:12}}>{(table.rows||[]).length} rows · {table.columns.length} cols</div></div>
                      <div style={{display:"flex",gap:6}}>
                        <Btn T={T} onClick={()=>setActiveTable(table)} size="sm">Open</Btn>
                        <Btn T={T} onClick={()=>saveTables(customTables.filter((_,i)=>i!==ti))} size="sm" danger>Del</Btn>
                      </div>
                    </div>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{table.columns.map((c: string)=><span key={c} style={{background:BASE_T.surface,borderRadius:100,padding:"2px 10px",color:BASE_T.text3,fontSize:11}}>{c}</span>)}</div>
                  </Card>
                ))}
                <Card T={T} highlight>
                  <div style={{color:T.accent,fontSize:14,fontWeight:700,marginBottom:12}}>+ Create Table</div>
                  {lbl("Table Name")}{inp(newTable.name,(v: string)=>setNewTable({...newTable,name:v}),"table_name")}
                  {lbl("Columns (comma-separated)")}{inp(newTable.columns,(v: string)=>setNewTable({...newTable,columns:v}),"id, name, value")}
                  <Btn T={T} onClick={()=>{if(!newTable.name)return;const t={name:newTable.name,columns:newTable.columns.split(",").map(s=>s.trim()).filter(Boolean),rows:[]};saveTables([...customTables,t]);setNewTable({name:"",columns:"id,name,value"});showToast("Table created!");}} full>Create Table</Btn>
                </Card>
              </>
            ):(
              <div>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
                  <button onClick={()=>setActiveTable(null)} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:BASE_T.text3,padding:0}}>←</button>
                  <div style={{color:BASE_T.text1,fontSize:17,fontWeight:700}}>🗄 {activeTable.name}</div>
                </div>
                <div style={{overflowX:"auto",marginBottom:14}}>
                  <table style={{width:"100%",borderCollapse:"collapse",background:"#fff",borderRadius:10,overflow:"hidden"}}>
                    <thead><tr style={{background:BASE_T.surface}}>{activeTable.columns.map((c: string)=><th key={c} style={{padding:"10px 12px",color:BASE_T.text3,fontSize:12,fontWeight:600,textAlign:"left",borderBottom:`1px solid ${BASE_T.border}`}}>{c}</th>)}<th style={{padding:"10px 12px",borderBottom:`1px solid ${BASE_T.border}`}}>Act</th></tr></thead>
                    <tbody>{(activeTable.rows||[]).map((row: any,ri: number)=><tr key={ri} style={{borderBottom:`1px solid ${BASE_T.border}`}}>{activeTable.columns.map((c: string)=><td key={c} style={{padding:"10px 12px",color:BASE_T.text2,fontSize:13}}>{row[c]||"—"}</td>)}<td style={{padding:"10px 12px"}}><button onClick={()=>{const u={...activeTable,rows:(activeTable.rows||[]).filter((_: any,i: number)=>i!==ri)};setActiveTable(u);saveTables(customTables.map(t=>t.name===u.name?u:t));}} style={{background:BASE_T.lossBg,border:`1px solid ${BASE_T.loss}33`,borderRadius:6,padding:"4px 10px",color:BASE_T.loss,fontSize:11,cursor:"pointer"}}>Del</button></td></tr>)}</tbody>
                  </table>
                </div>
                <Card T={T} highlight>
                  <div style={{color:T.accent,fontSize:13,fontWeight:700,marginBottom:10}}>+ Add Row</div>
                  {activeTable.columns.map((c: string)=><div key={c}>{lbl(c)}{inp(newRow[c]||"",(v: string)=>setNewRow({...newRow,[c]:v}),c)}</div>)}
                  <Btn T={T} onClick={()=>{const u={...activeTable,rows:[...(activeTable.rows||[]),{...newRow}]};setActiveTable(u);saveTables(customTables.map(t=>t.name===u.name?u:t));setNewRow({});showToast("Row added!");}} full>Add Row</Btn>
                </Card>
              </div>
            )}
          </div>
        )}

        {/* ── TERMS ── */}
        {aTab==="terms"&&(
          <div>
            <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700,marginBottom:14}}>Terms & Conditions</div>
            <Card T={T}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <div style={{color:BASE_T.text1,fontSize:14,fontWeight:700}}>Agreement Text</div>
                <div style={{display:"flex",gap:8,alignItems:"center"}}>{lbl("Version")}<input value={config.termsVersion||"1.0"} onChange={e=>setConfig({...config,termsVersion:e.target.value})} style={{width:60,background:BASE_T.layer2,border:`1.5px solid ${BASE_T.border}`,borderRadius:8,padding:"5px 8px",color:BASE_T.text1,fontSize:13,outline:"none",textAlign:"center"}}/></div>
              </div>
              <textarea value={terms} onChange={e=>setTerms(e.target.value)} rows={16} style={{width:"100%",background:BASE_T.layer2,border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:12,color:BASE_T.text1,fontSize:13,outline:"none",boxSizing:"border-box",resize:"vertical",lineHeight:1.7,fontFamily:T.fontFamily||BASE_T.font}}/>
              <Btn T={T} onClick={async()=>{localStorage.setItem("terms_content",terms);showToast("Terms saved!");}} full style={{marginTop:10}}>Save Terms</Btn>
            </Card>
          </div>
        )}

        {/* ── NEWS ── */}
        {aTab==="news"&&(
          <div>
            <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700,marginBottom:14}}>News Feed</div>
            {news.map((n: any)=>(
              <Card key={n.id} T={T}>
                {editNews?.id===n.id?(
                  <div>
                    {lbl("Title")}{inp(editNews.title,(v: string)=>setEditNews({...editNews,title:v}))}
                    {lbl("Source")}{inp(editNews.source,(v: string)=>setEditNews({...editNews,source:v}))}
                    {lbl("Time")}{inp(editNews.time,(v: string)=>setEditNews({...editNews,time:v}))}
                    <div style={{display:"flex",gap:8}}><Btn T={T} onClick={()=>{setNews(news.map((x: any)=>x.id===editNews.id?editNews:x));setEditNews(null);showToast("Updated!");}} style={{flex:1}}>Save</Btn><Btn T={T} onClick={()=>setEditNews(null)} outline style={{flex:1}}>Cancel</Btn></div>
                  </div>
                ):(
                  <div style={{display:"flex",gap:8}}>
                    <div style={{flex:1}}><div style={{color:BASE_T.text2,fontSize:14,lineHeight:1.5}}>{n.title}</div><div style={{color:T.accent,fontSize:12,marginTop:4}}>{n.source} · {n.time}</div></div>
                    <div style={{display:"flex",flexDirection:"column",gap:6}}><Btn T={T} onClick={()=>setEditNews({...n})} size="sm">Edit</Btn><Btn T={T} onClick={()=>{setNews(news.filter((x: any)=>x.id!==n.id));showToast("Removed","error");}} size="sm" danger>Del</Btn></div>
                  </div>
                )}
              </Card>
            ))}
            <Card T={T} highlight>
              <div style={{color:T.accent,fontSize:14,fontWeight:700,marginBottom:12}}>+ Add Article</div>
              {lbl("Title")}{inp(newNews.title,(v: string)=>setNewNews({...newNews,title:v}),"Article title")}
              {lbl("Source")}{inp(newNews.source,(v: string)=>setNewNews({...newNews,source:v}),"CoinDesk")}
              {lbl("Time")}{inp(newNews.time,(v: string)=>setNewNews({...newNews,time:v}),"2h ago")}
              <Btn T={T} onClick={()=>{if(!newNews.title)return;setNews([{...newNews,id:Date.now()},...news]);setNewNews({title:"",time:"Just now",source:"OKX Blog"});showToast("Added!");}} full>Add Article</Btn>
            </Card>
          </div>
        )}

        {/* ── CONFIG ── */}
        {aTab==="config"&&(
          <div>
            <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700,marginBottom:14}}>App Configuration</div>
            <Card T={T}>{lbl("Announcement Text")}{inp(config.announcement,(v: string)=>setConfig({...config,announcement:v}))}{lbl("Featured Banner Text")}{inp(config.featuredBanner,(v: string)=>setConfig({...config,featuredBanner:v}))}</Card>
            <Card T={T}>
              <Toggle T={T} label="Deposits Enabled"    val={config.depositEnabled}   onChange={(v: boolean)=>setConfig({...config,depositEnabled:v})}/>
              <Divider/><Toggle T={T} label="Withdrawals Enabled" val={config.withdrawEnabled}  onChange={(v: boolean)=>setConfig({...config,withdrawEnabled:v})}/>
              <Divider/><Toggle T={T} label="Trading Enabled"     val={config.tradeEnabled}     onChange={(v: boolean)=>setConfig({...config,tradeEnabled:v})}/>
              <Divider/><Toggle T={T} label="Maintenance Mode"    val={config.maintenanceMode}  onChange={(v: boolean)=>setConfig({...config,maintenanceMode:v})}/>
            </Card>
            {config.maintenanceMode&&<Card T={T}>{lbl("Message")}{inp(config.maintenanceMsg,(v: string)=>setConfig({...config,maintenanceMsg:v}))}</Card>}
            <Card T={T}>
              <div style={{color:BASE_T.loss,fontSize:14,fontWeight:700,marginBottom:10}}>⚠ Danger Zone</div>
              <Btn T={T} onClick={()=>{if(window.confirm("Reset config?"))setConfig(DEFAULT_CONFIG);showToast("Reset");}} full danger>Reset All Config</Btn>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
