/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LoginScreen } from './screens/LoginScreen';
import { RegisterScreen } from './screens/RegisterScreen';
import { HomeScreen } from './screens/HomeScreen';
import { MarketsScreen } from './screens/MarketsScreen';
import { TradeScreen } from './screens/TradeScreen';
import { P2PScreen } from './screens/P2PScreen';
import { AssetsScreen } from './screens/AssetsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { AdminPanel } from './screens/AdminPanel';
import { DepositModal, WithdrawalModal } from './screens/Modals';
import { DailyTermsModal, BottomNav, Toast } from './components/Navigation';
import { BASE_T, mkTheme, BlockedScreen } from './components/Shared';
import { DEFAULT_CONFIG as DEFAULT_APP_CONFIG, DEFAULT_TERMS } from './constants';
import { supabase } from './lib/supabase';

export default function App() {
  const [route, setRoute] = useState(window.location.hash || '#/login');
  const [user, setUser] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [config, setConfig] = useState<any>(DEFAULT_APP_CONFIG);
  const [terms, setTerms] = useState(DEFAULT_TERMS);
  const [news, setNews] = useState<any[]>([]);
  const [toast, setToast] = useState<{msg:string,type:"success"|"error"}|null>(null);
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [dailyTermsAgreed, setDailyTermsAgreed] = useState(true);

  const showToast = (msg:string,type:"success"|"error"="success") => {
    setToast({msg,type}); setTimeout(()=>setToast(null),3000);
  };

  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash || '#/login');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const loadData = async () => {
      const localUsers = localStorage.getItem("users");
      if (localUsers) setUsers(JSON.parse(localUsers));

      if (!supabase) return;
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const { data: profile } = await supabase.from('profiles').select('*').eq('id', session.user.id).single();
          if (profile) setUser(profile);
        }

        const { data: appConfig } = await supabase.from('app_config').select('*').single();
        if (appConfig) setConfig(appConfig);

        const { data: allUsers } = await supabase.from('profiles').select('*');
        if (allUsers) setUsers(allUsers);

        const { data: termsData } = await supabase.from('app_config').select('terms').single();
        if (termsData?.terms) setTerms(termsData.terms);

        const { data: newsData } = await supabase.from('news').select('*').order('created_at', { ascending: false });
        if (newsData) setNews(newsData);

      } catch (error) {
        console.error("Error loading data:", error);
      }
    };
    loadData();

    if (!supabase) return;
    const configSub = supabase.channel('app_config_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'app_config' }, payload => {
        setConfig(payload.new);
      }).subscribe();

    return () => { supabase.removeChannel(configSub); };
  }, []);

  useEffect(() => {
    if (user && user.role !== 'admin') {
      const today = new Date().toDateString();
      if (user.lastTermsAgreedDate !== today) {
        setDailyTermsAgreed(false);
      } else {
        setDailyTermsAgreed(true);
      }
    } else {
      setDailyTermsAgreed(true);
    }
  }, [user]);

  const isDark = user?.settings?.isDark ?? config.isDark ?? false;

  const themeCSS = `
    :root {
      --bg: ${isDark ? "#000000" : "#f2f3f7"};
      --layer1: ${isDark ? "#121212" : "#ffffff"};
      --layer2: ${isDark ? "#1e1e1e" : "#f8f8fb"};
      --surface: ${isDark ? "#1e1e1e" : "#ededf2"};
      --border: ${isDark ? "#333333" : "#e2e2e8"};
      --border2: ${isDark ? "#444444" : "#c8c8d0"};
      --text1: ${isDark ? "#ffffff" : "#0c0c0e"};
      --text2: ${isDark ? "#e0e0e0" : "#1c1c20"};
      --text3: ${isDark ? "#a0a0a0" : "#46464e"};
      --text4: ${isDark ? "#8a8a94" : "#8a8a94"};
      --text5: ${isDark ? "#666666" : "#b0b0b8"};
      --profit: #00C087;
      --profitBg: ${isDark ? "rgba(0,192,135,0.15)" : "#f0fdf4"};
      --loss: #FF5353;
      --lossBg: ${isDark ? "rgba(255,83,83,0.15)" : "#fef2f2"};
      --warn: #d97706;
      --warnBg: ${isDark ? "rgba(217,119,6,0.15)" : "#fffbeb"};
      --shadow: ${isDark ? "0 1px 6px rgba(0,0,0,0.5)" : "0 1px 6px rgba(0,0,0,0.07)"};
      --shadowMd: ${isDark ? "0 4px 18px rgba(0,0,0,0.5)" : "0 4px 18px rgba(0,0,0,0.11)"};
      --accent: ${config.primaryColor || (isDark ? "#FFFFFF" : "#000000")};
    }
    * {
      transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
    }
  `;

  const T = mkTheme(config);

  if (config.maintenanceMode && user?.role !== 'admin') {
    return (
      <>
        <style>{themeCSS}</style>
        <BlockedScreen T={T} msg="System Maintenance" sub="We'll be back shortly." />
      </>
    );
  }

  if (user?.status === 'frozen') return <BlockedScreen T={T} msg="Account Frozen" sub="Contact support for assistance." />;
  if (user?.status === 'deactivated') return <BlockedScreen T={T} msg="Account Deactivated" sub="This account is no longer active." />;
  if (user?.status === 'suspended') return <BlockedScreen T={T} msg="Account Suspended" sub="Access denied due to policy violation." />;

  const renderRoute = () => {
    const handleLogin = (u: any) => {
      setUser(u);
      if (u.role === 'admin') {
        window.location.hash = '#/admin';
      } else {
        window.location.hash = `#/user/${u.id}/home`;
      }
    };

    if (route === '#/login') return <LoginScreen T={T} onLogin={handleLogin} onGoRegister={() => window.location.hash = '#/register'} config={config} db={supabase} users={users} setUsers={setUsers} showToast={showToast} />;
    if (route === '#/register') return <RegisterScreen T={T} onGoLogin={() => window.location.hash = '#/login'} config={config} db={supabase} users={users} setUsers={setUsers} showToast={showToast} />;
    
    if (route.startsWith('#/admin')) {
      if (user?.role === 'admin') {
        return <AdminPanel T={T} user={user} users={users} setUsers={setUsers} config={config} setConfig={setConfig} terms={terms} setTerms={setTerms} news={news} setNews={setNews} showToast={showToast} onClose={() => window.location.hash = `#/user/${user.id}/home`} />;
      } else {
        return <LoginScreen T={T} onLogin={handleLogin} onGoRegister={() => window.location.hash = '#/register'} config={config} db={supabase} users={users} setUsers={setUsers} showToast={showToast} />;
      }
    }

    if (route.startsWith('#/user/')) {
      if (!user) { window.location.hash = '#/login'; return null; }
      const parts = route.split('/');
      const tab = parts[3] || 'home';
      
      return (
        <div style={{height:"100vh",display:"flex",flexDirection:"column",background:BASE_T.bg,fontFamily:T.fontFamily||BASE_T.font,color:BASE_T.text1,position:"relative",overflow:"hidden"}}>
          {toast && <Toast toast={toast} />}
          {!dailyTermsAgreed && <DailyTermsModal T={T} user={user} setUser={setUser} users={users} setUsers={setUsers} terms={terms} C={config} onAgree={() => setDailyTermsAgreed(true)} />}
          
          <div style={{flex:1,overflowY:"auto",paddingBottom:60}}>
            {tab === 'home' && <HomeScreen T={T} user={user} config={config} news={news} onDeposit={() => setShowDeposit(true)} onWithdraw={() => setShowWithdraw(true)} />}
            {tab === 'markets' && <MarketsScreen T={T} config={config} />}
            {tab === 'trade' && <TradeScreen T={T} user={user} config={config} />}
            {tab === 'p2p' && <P2PScreen T={T} user={user} config={config} showToast={showToast} />}
            {tab === 'assets' && <AssetsScreen T={T} user={user} config={config} onDeposit={() => setShowDeposit(true)} onWithdraw={() => setShowWithdraw(true)} />}
            {tab === 'profile' && <ProfileScreen T={T} user={user} setUser={setUser} config={config} setConfig={setConfig} terms={terms} showToast={showToast} />}
          </div>

          <BottomNav tab={tab} setTab={(t:string) => window.location.hash = `#/user/${user.id}/${t}`} uid={user.id} T={T} />

          {showDeposit && <DepositModal T={T} onClose={() => setShowDeposit(false)} user={user} setUser={setUser} users={users} setUsers={setUsers} db={supabase} token={user.id} />}
          {showWithdraw && <WithdrawalModal T={T} onClose={() => setShowWithdraw(false)} user={user} />}
        </div>
      );
    }

    return <LoginScreen T={T} onLogin={handleLogin} onGoRegister={() => window.location.hash = '#/register'} config={config} db={supabase} users={users} setUsers={setUsers} showToast={showToast} />;
  };

  return (
    <div style={{maxWidth:480,margin:"0 auto",height:"100vh",background:BASE_T.bg,position:"relative",boxShadow:"0 0 40px rgba(0,0,0,0.1)"}}>
      <style>{themeCSS}</style>
      {renderRoute()}
    </div>
  );
}
