import React, { useState, useRef } from 'react';
import { BASE_T, Inp, Btn, StatusBadge, Toggle } from '../components/Shared';
import { CURRENCIES, CHART_TYPES, DEFAULT_TERMS } from '../constants';
import { supabase } from '../lib/supabase';

export function ProfileScreen({ T, user, setUser, config:C, onLogout, users, setUsers, terms }: any) {
  const [tab, setTab]   = useState("profile");
  const [local, setLocal] = useState({...user});
  const [saved, setSaved] = useState(false);
  const [viewTerms, setViewTerms] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const save = async () => {
    const u={...user,...local};
    setUser(u);
    const up=(users||[]).map((x: any)=>x.id===u.id?u:x); setUsers(up);
    localStorage.setItem("users",JSON.stringify(up));
    
    if (supabase && u.id) {
      await supabase.from('users').update({
        full_name: u.fullName,
        phone: u.phone,
        avatar_emoji: u.avatarEmoji,
        avatar_url: u.avatarUrl,
        settings: u.settings
      }).eq('id', u.id);
      
      await supabase.from('profiles').upsert({
        id: u.id,
        full_name: u.fullName,
        avatar_emoji: u.avatarEmoji,
        avatar_url: u.avatarUrl
      });
    }
    
    setSaved(true); setTimeout(()=>setSaved(false),2000);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !supabase || !user?.id) return;
    
    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}-${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;
      
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);
        
      if (uploadError) throw uploadError;
      
      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      
      setLocal({ ...local, avatarUrl: data.publicUrl, avatarEmoji: null });
      
    } catch (error) {
      console.error('Error uploading avatar:', error);
    } finally {
      setUploading(false);
    }
  };

  if(viewTerms) return (
    <div style={{flex:1,display:"flex",flexDirection:"column"}}>
      <div style={{background:T.cardBg||"#fff",borderBottom:`1px solid ${BASE_T.border}`,padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
        <button onClick={()=>setViewTerms(false)} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:BASE_T.text3,padding:0}}>←</button>
        <div style={{color:BASE_T.text1,fontSize:16,fontWeight:700}}>Terms & Conditions</div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:16}}><pre style={{color:BASE_T.text2,fontSize:13,lineHeight:1.8,fontFamily:T.fontFamily||BASE_T.font,whiteSpace:"pre-wrap"}}>{terms||DEFAULT_TERMS}</pre></div>
    </div>
  );

  return (
    <div>
      <div style={{background:T.cardBg||"#fff",padding:16,display:"flex",alignItems:"center",gap:14,borderBottom:`1px solid ${BASE_T.border}`}}>
        <div style={{width:54,height:54,borderRadius:"50%",background:BASE_T.surface,border:`1.5px solid ${BASE_T.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28, overflow: 'hidden'}}>
          {local?.avatarUrl ? <img src={local.avatarUrl} alt="Avatar" style={{width:'100%', height:'100%', objectFit:'cover'}} /> : (local?.avatarEmoji||"👤")}
        </div>
        <div style={{flex:1}}><div style={{color:BASE_T.text1,fontSize:17,fontWeight:700}}>{user?.fullName}</div><div style={{color:BASE_T.text4,fontSize:13}}>{user?.email}</div><StatusBadge status={user?.status||"active"}/></div>
      </div>
      <div style={{display:"flex",background:T.cardBg||"#fff",borderBottom:`1px solid ${BASE_T.border}`}}>
        {[["profile","Profile"],["settings","Settings"],["security","Security"]].map(([id,l])=>(
          <button key={id} onClick={()=>setTab(id)} style={{flex:1,background:"none",border:"none",borderBottom:`2px solid ${tab===id?T.accent:"transparent"}`,padding:"12px 8px",color:tab===id?T.accent:BASE_T.text4,fontSize:13,fontWeight:tab===id?700:400,cursor:"pointer"}}>{l}</button>
        ))}
      </div>
      <div style={{padding:16}}>
        {tab==="profile"&&(
          <div>
            <Inp T={T} label="Full Name"    val={local?.fullName||""} onChange={(v: string)=>setLocal({...local,fullName:v})}/>
            <Inp T={T} label="Email"        val={local?.email||""}    onChange={()=>{}} readOnly/>
            <Inp T={T} label="Phone"        val={local?.phone||""}    onChange={(v: string)=>setLocal({...local,phone:v})}/>
            <div style={{marginBottom:12}}>
              <div style={{color:BASE_T.text4,fontSize:12,marginBottom:5}}>Avatar</div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap", alignItems: 'center'}}>
                {["👤","👨","👩","🧑","👦","🧔","🦸","🧑‍💼","🧑‍💻","🦹"].map(e=>(
                  <button key={e} onClick={()=>setLocal({...local,avatarEmoji:e, avatarUrl:null})} style={{background:local?.avatarEmoji===e?`${T.accent}22`:BASE_T.surface,border:`1.5px solid ${local?.avatarEmoji===e?T.accent:BASE_T.border}`,borderRadius:10,padding:"8px",fontSize:22,cursor:"pointer"}}>{e}</button>
                ))}
                <input type="file" ref={fileInputRef} onChange={handleAvatarUpload} accept="image/*" style={{display: 'none'}} />
                <Btn T={T} onClick={() => fileInputRef.current?.click()} size="sm" outline disabled={uploading}>
                  {uploading ? 'Uploading...' : 'Upload Photo'}
                </Btn>
              </div>
            </div>
            {saved&&<div style={{color:BASE_T.profit,fontSize:13,marginBottom:8,fontWeight:600}}>✓ Saved!</div>}
            <Btn T={T} onClick={save} full>Save Profile</Btn>
          </div>
        )}
        {tab==="settings"&&(
          <div>
            <div style={{color:BASE_T.text4,fontSize:12,marginBottom:8,fontWeight:500}}>Appearance</div>
            <div style={{marginBottom:16, background:T.cardBg||"#fff", borderRadius:12, border:`1px solid ${BASE_T.border}`, padding:"0 14px"}}>
              <Toggle T={T} label="Dark Mode" sub="Switch between light and dark themes" val={local?.settings?.isDark||false} onChange={(v:boolean)=>setLocal({...local,settings:{...local.settings,isDark:v}})} />
            </div>
            <div style={{color:BASE_T.text4,fontSize:12,marginBottom:8,fontWeight:500}}>Currency Display</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16}}>
              {CURRENCIES.map(c=><button key={c} onClick={()=>setLocal({...local,settings:{...local.settings,currency:c}})} style={{background:(local?.settings?.currency||"USD")===c?T.accent:T.cardBg||"#fff",border:`1.5px solid ${(local?.settings?.currency||"USD")===c?T.accent:BASE_T.border}`,borderRadius:100,padding:"6px 14px",color:(local?.settings?.currency||"USD")===c?"#fff":BASE_T.text2,fontSize:13,fontWeight:(local?.settings?.currency||"USD")===c?600:400,cursor:"pointer"}}>{c}</button>)}
            </div>
            <div style={{color:BASE_T.text4,fontSize:12,marginBottom:8,fontWeight:500}}>Chart Display</div>
            <div style={{display:"flex",gap:8,marginBottom:20}}>
              {CHART_TYPES.map(c=><button key={c} onClick={()=>setLocal({...local,settings:{...local.settings,chartType:c}})} style={{flex:1,background:(local?.settings?.chartType||"Line")===c?T.accent:T.cardBg||"#fff",border:`1.5px solid ${(local?.settings?.chartType||"Line")===c?T.accent:BASE_T.border}`,borderRadius:10,padding:"10px 6px",color:(local?.settings?.chartType||"Line")===c?"#fff":BASE_T.text2,fontSize:12,fontWeight:(local?.settings?.chartType||"Line")===c?600:400,cursor:"pointer"}}>{c==="Line"?"📈":c==="Area"?"📉":c==="Bar"?"📊":"🕯"} {c}</button>)}
            </div>
            <div onClick={()=>setViewTerms(true)} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:14,background:T.cardBg||"#fff",borderRadius:12,border:`1px solid ${BASE_T.border}`,cursor:"pointer",marginBottom:8}}>
              <div><div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>Terms & Conditions</div><div style={{color:BASE_T.text4,fontSize:12,marginTop:2}}>View current agreement</div></div>
              <span style={{color:BASE_T.text4,fontSize:18}}>›</span>
            </div>
            {saved&&<div style={{color:BASE_T.profit,fontSize:13,marginBottom:8,fontWeight:600}}>✓ Saved!</div>}
            <Btn T={T} onClick={save} full>Save Settings</Btn>
          </div>
        )}
        {tab==="security"&&(
          <div>
            {[{i:"🔑",t:"Change Password",s:"Last changed: Never"},{i:"📱",t:"2-Factor Auth",s:"Not enabled"},{i:"📧",t:"Email Verification",s:user?.emailVerified?"Verified ✓":"Not verified"},{i:"🪪",t:"KYC Level",s:`Level ${user?.kycLevel||0}`}].map(it=>(
              <div key={it.t} style={{display:"flex",alignItems:"center",gap:14,padding:14,background:T.cardBg||"#fff",borderRadius:12,border:`1px solid ${BASE_T.border}`,marginBottom:8,cursor:"pointer"}}>
                <span style={{fontSize:24}}>{it.i}</span>
                <div style={{flex:1}}><div style={{color:BASE_T.text1,fontSize:14,fontWeight:600}}>{it.t}</div><div style={{color:BASE_T.text4,fontSize:12,marginTop:2}}>{it.s}</div></div>
                <span style={{color:BASE_T.text4,fontSize:18}}>›</span>
              </div>
            ))}
            <div style={{marginTop:16}}><Btn T={T} onClick={onLogout} full outline>Sign Out</Btn></div>
          </div>
        )}
      </div>
    </div>
  );
}
