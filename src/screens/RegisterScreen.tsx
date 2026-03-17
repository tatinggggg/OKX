import React, { useState, useEffect } from 'react';
import { BASE_T, mkTheme, Inp, Btn } from '../components/Shared';
import { COUNTRIES, DEFAULT_TERMS } from '../constants';

export function RegisterScreen({ onGoLogin, config:C, db, users, setUsers, showToast }: any) {
  const T = mkTheme(C);
  const [step, setStep]         = useState(0); // 0=form, 1=terms, 2=otp
  const [fullName, setFullName] = useState("");
  const [email, setEmail]       = useState("");
  const [country, setCountry]   = useState(COUNTRIES[0]);
  const [phoneLocal, setPhoneLocal] = useState("");
  const [pass, setPass]         = useState("");
  const [confirmPass, setConfirm] = useState("");
  const [otp, setOtp]           = useState("");
  const [termsOk, setTermsOk]   = useState(false);
  const [terms, setTerms]       = useState(DEFAULT_TERMS);
  const [err, setErr]           = useState("");
  const [loading, setLoading]   = useState(false);
  const phone = `${country.dial}${phoneLocal}`;

  useEffect(()=>{ 
    const t = localStorage.getItem("terms_content");
    if (t) setTerms(t);
  }, []);

  const handleForm = () => {
    if (!fullName||!email||!phoneLocal||!pass||!confirmPass){setErr("All fields required.");return;}
    if (pass!==confirmPass){setErr("Passwords do not match.");return;}
    if (pass.length<8){setErr("Password min 8 chars.");return;}
    setErr(""); setStep(1);
  };

  const handleTerms = async () => {
    if (!termsOk){setErr("Please agree to Terms.");return;}
    setErr(""); setLoading(true);
    const safeUsers = users || [];
    if (db) {
      const r = await db.auth.signUp(email, pass, { full_name:fullName, phone });
      if (r.error){setErr(r.error.message);setLoading(false);return;}
      await db.auth.sendOTP(email);
    } else {
      if (safeUsers.find((u: any)=>u.email===email)){setErr("Email already registered.");setLoading(false);return;}
    }
    setStep(2); setLoading(false);
  };

  const handleVerify = async () => {
    if (!otp||otp.length<4){setErr("Enter the code.");return;}
    setLoading(true);
    const safeUsers = users || [];
    if (db) {
      const r = await db.auth.verifyOTP(email, otp);
      if (r.error){setErr("Invalid code.");setLoading(false);return;}
      showToast("Account verified! Please sign in."); onGoLogin();
    } else {
      const role = safeUsers.length === 0 ? "admin" : "user";
      const nu = { id:`usr_${Date.now()}`, fullName, email, phone, password:pass, country:country.code, role, status:"active", emailVerified:true, kycLevel:"0", avatarEmoji:"👤", joined:new Date().toLocaleDateString(), settings:{currency:"USD",chartType:"Line"}, assets:[], totalBalance:"0.00", termsAgreed:true, lastTermsAgreedDate:"", createdAt:new Date().toISOString() };
      const updated = [...safeUsers, nu];
      setUsers(updated);
      localStorage.setItem("users", JSON.stringify(updated));
      showToast("Account created! Please sign in.");
      onGoLogin();
    }
    setLoading(false);
  };

  if (step===1) return (
    <div style={{flex:1,display:"flex",flexDirection:"column",background:T.bg||BASE_T.bg}}>
      <div style={{background:T.layer1||"#fff",borderBottom:`1px solid ${BASE_T.border}`,padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
        <button onClick={()=>setStep(0)} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:T.text3,padding:0}}>←</button>
        <div style={{color:T.text1,fontSize:16,fontWeight:700}}>Terms & Conditions</div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"16px"}}>
        <div style={{background:BASE_T.surface,borderRadius:12,padding:16,marginBottom:16,maxHeight:420,overflowY:"auto"}}>
          <pre style={{color:T.text2,fontSize:13,lineHeight:1.8,fontFamily:T.fontFamily||BASE_T.font,whiteSpace:"pre-wrap",margin:0}}>{terms}</pre>
        </div>
        <div style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:16,padding:14,background:`${T.accent}10`,border:`1px solid ${T.accent}44`,borderRadius:12,cursor:"pointer"}} onClick={()=>setTermsOk(!termsOk)}>
          <div style={{width:22,height:22,borderRadius:6,border:`2px solid ${termsOk?T.accent:BASE_T.border2}`,background:termsOk?T.accent:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>
            {termsOk&&<span style={{color:"#fff",fontSize:14,fontWeight:700}}>✓</span>}
          </div>
          <div style={{color:T.text2,fontSize:14,lineHeight:1.6}}>I have read and agree to the Terms and Conditions.</div>
        </div>
        {err&&<div style={{color:BASE_T.loss,fontSize:13,marginBottom:12}}>⚠ {err}</div>}
        <Btn T={T} onClick={handleTerms} full size="lg" disabled={loading}>{loading?"Processing…":"Agree & Send Verification"}</Btn>
      </div>
    </div>
  );

  if (step===2) return (
    <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"32px 24px",background:T.bg||BASE_T.bg}}>
      <div style={{fontSize:56,marginBottom:16}}>📧</div>
      <div style={{color:T.text1,fontSize:22,fontWeight:800,marginBottom:8,textAlign:"center"}}>Verify Your Email</div>
      <div style={{color:T.text3,fontSize:14,marginBottom:8,textAlign:"center",lineHeight:1.7,maxWidth:300}}>A 6-digit code was sent to</div>
      <div style={{background:`${T.accent}18`,border:`1.5px solid ${T.accent}44`,borderRadius:12,padding:"10px 20px",marginBottom:24,color:T.text1,fontSize:15,fontWeight:700}}>{email}</div>
      <div style={{width:"100%",maxWidth:320}}>
        <Inp T={T} label="Verification Code" val={otp} onChange={setOtp} placeholder="Enter 6-digit code"/>
        {err&&<div style={{color:BASE_T.loss,fontSize:13,marginBottom:12}}>⚠ {err}</div>}
        <Btn T={T} onClick={handleVerify} full size="lg" disabled={loading}>{loading?"Verifying…":"Verify & Create Account"}</Btn>
        <div style={{textAlign:"center",marginTop:14,color:T.accent,fontSize:13,cursor:"pointer"}}>Resend code</div>
      </div>
    </div>
  );

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"32px 24px",background:T.bg||BASE_T.bg}}>
      <div style={{width:50,height:50,background:T.accent,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:16,color:"#fff",marginBottom:20,overflow:"hidden"}}>
        {C?.logoImage ? <img src={C.logoImage} alt="logo" style={{width:"100%",height:"100%",objectFit:"cover"}}/> : C?.logoText||"OKX"}
      </div>
      <div style={{color:T.text1,fontSize:24,fontWeight:800,marginBottom:4}}>Create Account</div>
      <div style={{color:T.text4,fontSize:14,marginBottom:20}}>Join {C?.appName||"OKX"}</div>
      <div style={{width:"100%",maxWidth:340}}>
        <Inp T={T} label="Full Name" val={fullName} onChange={setFullName} placeholder="John Doe"/>
        <Inp T={T} label="Email Address" val={email} onChange={setEmail} type="email" placeholder="you@example.com"/>

        <div style={{marginBottom:12}}>
          <div style={{color:BASE_T.text4,fontSize:12,marginBottom:5,fontWeight:500}}>Country</div>
          <div style={{position:"relative"}}>
            <select value={country.code} onChange={e=>setCountry(COUNTRIES.find(c=>c.code===e.target.value)||COUNTRIES[0])}
              style={{width:"100%",background:"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"11px 14px",color:BASE_T.text1,fontSize:14,outline:"none",WebkitAppearance:"none",fontFamily:T.fontFamily||BASE_T.font}}>
              {COUNTRIES.map(c=><option key={c.code} value={c.code}>{c.flag} {c.name} ({c.dial})</option>)}
            </select>
          </div>
        </div>

        <div style={{marginBottom:12}}>
          <div style={{color:BASE_T.text4,fontSize:12,marginBottom:5,fontWeight:500}}>Phone Number</div>
          <div style={{display:"flex",gap:8}}>
            <div style={{background:BASE_T.surface,border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"11px 12px",color:BASE_T.text1,fontSize:14,fontWeight:600,whiteSpace:"nowrap",flexShrink:0}}>{country.flag} {country.dial}</div>
            <input value={phoneLocal} onChange={e=>setPhoneLocal(e.target.value)} placeholder="555 000 0000"
              style={{flex:1,background:"#fff",border:`1.5px solid ${BASE_T.border}`,borderRadius:10,padding:"11px 14px",color:BASE_T.text1,fontSize:14,outline:"none",boxSizing:"border-box",fontFamily:T.fontFamily||BASE_T.font}}/>
          </div>
        </div>

        <Inp T={T} label="Password" val={pass} onChange={setPass} type="password" placeholder="Min 8 characters"/>
        <Inp T={T} label="Confirm Password" val={confirmPass} onChange={setConfirm} type="password" placeholder="Repeat password"/>
        {err&&<div style={{color:BASE_T.loss,fontSize:13,marginBottom:12,fontWeight:500}}>⚠ {err}</div>}
        <Btn T={T} onClick={handleForm} full size="lg">Continue →</Btn>
        <div style={{textAlign:"center",marginTop:16,color:T.text4,fontSize:14}}>
          Have an account? <span style={{color:T.accent,fontWeight:600,cursor:"pointer"}} onClick={onGoLogin}>Sign In</span>
        </div>
      </div>
    </div>
  );
}
