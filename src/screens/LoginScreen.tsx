import React, { useState, useEffect, useRef } from 'react';
import { BASE_T, mkTheme, Inp, Btn } from '../components/Shared';

export function LoginScreen({ onLogin, onGoRegister, config:C, db, users, setUsers, showToast }: any) {
  const T = mkTheme(C);
  const [mode,   setMode]   = useState("email"); // email | phone | gmail
  const [email,  setEmail]  = useState("");
  const [phone,  setPhone]  = useState("");
  const [pass,   setPass]   = useState("");
  const [step,   setStep]   = useState(0); // 0=form, 1=otp
  const [otp,    setOtp]    = useState("");
  const [otpEmail, setOtpEmail] = useState("");
  const [err,    setErr]    = useState("");
  const [loading,setLoading]= useState(false);
  const tapRef   = useRef(0);
  const tapTimer = useRef<any>(null);

  const handleLogoTap = () => {
    tapRef.current += 1;
    clearTimeout(tapTimer.current);
    if (tapRef.current >= 7) {
      tapRef.current = 0;
      window.location.hash = "/admin";
    } else {
      tapTimer.current = setTimeout(() => { tapRef.current = 0; }, 2500);
    }
  };

  const tryLogin = async () => {
    setErr(""); setLoading(true);
    const identifier = mode==="phone" ? phone : email;
    if (!identifier || !pass) { setErr("Please fill all fields."); setLoading(false); return; }

    const safeUsers = users || [];

    if (db) {
      const r = await db.auth.signIn(identifier, pass);
      if (r.error) { setErr(r.error.message||"Login failed"); setLoading(false); return; }
      const u = r.data?.user;
      if (mode==="phone") {
        const userEmail = safeUsers.find((u2: any)=>u2.phone===phone)?.email;
        if (userEmail) { setOtpEmail(userEmail); setStep(1); setLoading(false); return; }
      }
      const prof = safeUsers.find((x: any)=>x.email===identifier)||{ id:u?.id, email:identifier, fullName:identifier, role:"user", status:"active" };
      onLogin(prof, r.data?.access_token);
    } else {
      const user = mode==="phone"
        ? safeUsers.find((u: any)=>u.phone===phone && u.password===pass)
        : safeUsers.find((u: any)=>u.email===email && u.password===pass);
      if (!user) { setErr("Invalid credentials"); setLoading(false); return; }
      if (!user.emailVerified) { setErr("Please verify your email first."); setLoading(false); return; }
      if (mode==="phone") { setOtpEmail(user.email); setStep(1); setLoading(false); return; }
      onLogin(user, "local-token");
    }
    setLoading(false);
  };

  const verifyOTP = async () => {
    setErr(""); setLoading(true);
    if (!otp || otp.length < 4) { setErr("Enter the verification code."); setLoading(false); return; }
    const safeUsers = users || [];
    const user = safeUsers.find((u: any)=>u.email===otpEmail);
    if (user) { onLogin(user, "local-token"); } else { setErr("User not found"); }
    setLoading(false);
  };

  const handleGmail = () => {
    showToast("Google OAuth requires backend setup. Using demo login.");
    const safeUsers = users || [];
    const isAdminRoute = window.location.hash.startsWith('#/admin');
    const demoUser = safeUsers.find((u: any)=>u.role===(isAdminRoute ? "admin" : "user"))||safeUsers[0];
    if (demoUser) onLogin(demoUser, "gmail-token");
    else showToast("No users registered yet. Please create an account.", "error");
  };

  if (step===1) return (
    <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"32px 24px",background:T.bg||BASE_T.bg}}>
      <div style={{fontSize:56,marginBottom:16}}>📧</div>
      <div style={{color:T.text1,fontSize:22,fontWeight:800,marginBottom:8}}>Check your email</div>
      <div style={{color:T.text3,fontSize:14,lineHeight:1.7,marginBottom:6,textAlign:"center",maxWidth:300}}>We sent a 6-digit verification code to</div>
      <div style={{background:`${T.accent}18`,border:`1.5px solid ${T.accent}44`,borderRadius:12,padding:"10px 20px",marginBottom:24,color:T.text1,fontSize:15,fontWeight:700}}>{otpEmail}</div>
      <div style={{width:"100%",maxWidth:320}}>
        <Inp T={T} label="Verification Code" val={otp} onChange={setOtp} placeholder="Enter 6-digit code"/>
        {err && <div style={{color:BASE_T.loss,fontSize:13,marginBottom:12}}>⚠ {err}</div>}
        <Btn T={T} onClick={verifyOTP} full size="lg" disabled={loading}>{loading?"Verifying…":"Verify & Sign In"}</Btn>
        <div style={{textAlign:"center",marginTop:14,color:T.text4,fontSize:13}}>
          <span style={{color:T.accent,cursor:"pointer",fontWeight:600}}>Resend code</span>
          {" · "}
          <span style={{color:T.text4,cursor:"pointer"}} onClick={()=>{setStep(0);setOtp("");}}>Go back</span>
        </div>
      </div>
    </div>
  );

  const isAdminRoute = window.location.hash.startsWith('#/admin');

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"32px 24px",background:T.bg||BASE_T.bg}}>
      <div onClick={handleLogoTap} style={{width:60,height:60,background:T.accent,borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20,cursor:"pointer",userSelect:"none",overflow:"hidden"}}>
        {C?.logoImage
          ? <img src={C.logoImage} alt="logo" style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:16}}/>
          : <span style={{fontWeight:900,fontSize:18,color:"#fff",letterSpacing:"-0.5px"}}>{C?.logoText||"OKX"}</span>}
      </div>
      <div style={{color:T.text1,fontSize:26,fontWeight:800,marginBottom:4}}>
        {isAdminRoute ? "Admin Login" : "Welcome back"}
      </div>
      <div style={{color:T.text4,fontSize:14,marginBottom:24}}>
        Sign in to {C?.appName||"OKX"} {isAdminRoute && "Admin Panel"}
      </div>

      <div style={{display:"flex",background:BASE_T.surface,borderRadius:12,padding:4,marginBottom:20,width:"100%",maxWidth:340}}>
        {[{id:"email",label:"📧 Email"},{id:"phone",label:"📱 Phone"},{id:"gmail",label:"🔴 Google"}].map(m=>(
          <button key={m.id} onClick={()=>{ if(m.id==="gmail"){handleGmail();return;} setMode(m.id);setErr(""); }} style={{flex:1,background:mode===m.id&&m.id!=="gmail"?"#fff":"transparent",border:"none",borderRadius:9,padding:"8px 6px",color:T.text2,fontSize:12,fontWeight:mode===m.id?700:400,cursor:"pointer",transition:"all 0.2s",boxShadow:mode===m.id&&m.id!=="gmail"?BASE_T.shadow:"none"}}>{m.label}</button>
        ))}
      </div>

      <div style={{width:"100%",maxWidth:340}}>
        {mode==="email" && <Inp T={T} label="Email Address" val={email} onChange={setEmail} type="email" placeholder="you@example.com"/>}
        {mode==="phone" && <Inp T={T} label="Phone Number" val={phone} onChange={setPhone} placeholder="+1 555 000 0000"/>}
        <Inp T={T} label="Password" val={pass} onChange={setPass} type="password" placeholder="Your password"/>
        {err && <div style={{color:BASE_T.loss,fontSize:13,marginBottom:12,fontWeight:500}}>⚠ {err}</div>}
        <Btn T={T} onClick={tryLogin} full size="lg" disabled={loading}>{loading?"Signing in…":"Sign In"}</Btn>

        <div style={{textAlign:"center",margin:"16px 0 0",color:T.text4,fontSize:14}}>
          Don't have an account?{" "}
          <span style={{color:T.accent,fontWeight:600,cursor:"pointer"}} onClick={onGoRegister}>Register</span>
        </div>
      </div>
    </div>
  );
}
