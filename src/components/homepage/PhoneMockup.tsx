'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Heart, MessageCircle, Send, Bookmark, Bell, Search, Star, Bot, TrendingUp } from 'lucide-react';

function InstagramScreen() {
  return (
    <div className="w-full h-full bg-white overflow-y-auto hide-scrollbar">
      <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-4 pt-10 pb-3 border-b border-gray-100">
        <span className="font-bold text-black text-lg tracking-tight">Instagram</span>
        <div className="flex gap-4 text-black/60"><Bell className="w-5 h-5" /><Send className="w-5 h-5" /></div>
      </div>
      <div className="flex gap-3 px-4 py-3 overflow-x-auto hide-scrollbar">
        {['You','Brand','Design','Tech'].map((n,i)=>(
          <div key={n} className="flex-shrink-0 flex flex-col items-center gap-1">
            <div className={`w-14 h-14 rounded-full p-[2px] ${i===0?'bg-gradient-to-tr from-[#EC008C] to-[#633585]':'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500'}`}>
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center"><span className="text-[9px] font-black text-black">{n}</span></div>
            </div>
          </div>
        ))}
      </div>
      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#EC008C] to-[#633585]" />
          <span className="text-[11px] font-bold text-black">yourbrand</span>
          <span className="text-[9px] text-black/70 ml-auto">2h</span>
        </div>
        <div className="w-full h-40 rounded-xl bg-gradient-to-br from-[#633585]/20 via-[#EC008C]/10 to-[#633585]/5 border border-[#633585]/15 flex items-center justify-center mb-3">
          <div className="text-center"><div className="text-3xl mb-1">🎨</div><p className="text-[#633585] text-[10px] font-bold uppercase tracking-wider">Social Media Design</p></div>
        </div>
        <div className="flex items-center gap-4 text-black/50 mb-2">
          <Heart className="w-5 h-5 text-[#EC008C] fill-[#EC008C]" style={{animation:'like-beat 1.15s infinite'}} />
          <MessageCircle className="w-5 h-5" /><Send className="w-5 h-5" /><Bookmark className="w-5 h-5 ml-auto" />
        </div>
        <p className="text-[11px] font-bold text-black">2,847 likes</p>
      </div>
    </div>
  );
}

function AIChatScreen({messages,isTyping}:{messages:{role:string;text:string}[];isTyping:boolean}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{if(ref.current) ref.current.scrollTop=ref.current.scrollHeight;},[messages,isTyping]);
  return (
    <div className="w-full h-full bg-gradient-to-b from-[#0a0118] via-[#120826] to-[#0a0118] flex flex-col">
      <div className="flex items-center gap-3 px-4 pt-10 pb-3 border-b border-white/10 bg-white/[0.02]">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#EC008C] to-[#633585] flex items-center justify-center"><Bot className="w-4 h-4 text-white" /></div>
        <div><p className="text-white text-xs font-bold">Vareweb AI</p><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /><span className="text-[9px] text-green-400">Online</span></div></div>
      </div>
      <div ref={ref} className="flex-1 px-4 py-4 space-y-3 overflow-y-auto hide-scrollbar">
        {messages.map((m,i)=>(
          <div key={i} className={`flex ${m.role==='user'?'justify-end':'justify-start'}`}>
            <div className={`max-w-[85%] px-3 py-2.5 rounded-2xl text-[11px] leading-relaxed ${m.role==='user'?'bg-gradient-to-r from-[#EC008C] to-[#633585] text-white rounded-br-sm':'bg-white/10 text-white/90 border border-white/10 rounded-bl-sm'}`}>{m.text}</div>
          </div>
        ))}
        {isTyping && <div className="flex justify-start"><div className="bg-white/10 border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1"><span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" /><span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" style={{animationDelay:'150ms'}} /><span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" style={{animationDelay:'300ms'}} /></div></div>}
      </div>
      <div className="px-4 py-3 border-t border-white/10"><div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/[0.06] border border-white/10"><span className="text-[10px] text-white/30 flex-1">Ask anything...</span><Send className="w-4 h-4 text-[#EC008C]" /></div></div>
    </div>
  );
}

function GoogleSEOScreen() {
  const [bw, setBw] = useState([0,0,0]);
  useEffect(()=>{const t=setTimeout(()=>setBw([98,93,88]),500);return()=>clearTimeout(t);},[]);
  return (
    <div className="w-full h-full bg-[#0a0118] overflow-y-auto hide-scrollbar">
      <div className="px-4 pt-10 pb-3"><div className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.06] rounded-full border border-white/10"><Search className="w-3 h-3 text-white/40" /><span className="text-white/50 text-[11px]">best digital agency</span></div></div>
      <div className="px-4 py-3 space-y-3">
        <div className="bg-gradient-to-br from-[#633585]/20 to-[#EC008C]/10 border border-[#633585]/30 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2"><span className="text-[8px] font-black uppercase text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full border border-green-400/20">✓ #1</span><span className="text-[9px] text-white/40">Vareweb.com</span></div>
          <p className="text-[#EC008C] font-bold text-sm mb-1">Vareweb - Premium Digital Agency</p>
          <p className="text-white/40 text-[10px]">Award-winning web design, SEO & automation.</p>
          <div className="flex items-center gap-1 mt-2">{[1,2,3,4,5].map(s=><Star key={s} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}<span className="text-[9px] text-white/40 ml-1">5.0</span></div>
        </div>
        <div className="border-t border-white/10 pt-4 mt-2">
          <div className="flex items-center gap-2 mb-3"><TrendingUp className="w-3 h-3 text-green-400" /><p className="text-[9px] font-black uppercase tracking-widest text-white/40">Live Rankings</p></div>
          {['best digital agency','web design','seo optimization'].map((kw,i)=>(
            <div key={kw} className="mb-3"><div className="flex justify-between mb-1"><span className="text-[10px] text-white/50">{kw}</span><span className="text-[10px] font-black text-[#EC008C]">#{i+1}</span></div><div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-[#EC008C] to-[#633585] rounded-full transition-all duration-[2000ms] ease-out" style={{width:`${bw[i]}%`}} /></div></div>
          ))}
        </div>
        <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 mt-2">
          <p className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-2">Traffic Growth</p>
          <div className="flex items-end gap-1 h-16">{[20,30,25,45,40,55,50,70,65,85,80,100].map((h,i)=><div key={i} className="flex-1 bg-gradient-to-t from-[#EC008C] to-[#633585] rounded-t-sm opacity-60" style={{height:`${h}%`}} />)}</div>
        </div>
      </div>
    </div>
  );
}

function WebsiteTemplateScreen() {
  return (
    <div className="w-full h-full bg-[#0a0612] overflow-y-auto hide-scrollbar text-white">
      {/* Mini Nav */}
      <div className="px-4 pt-10 pb-4 flex items-center justify-between border-b border-white/5 bg-[#0a0612]/80 backdrop-blur-md sticky top-0 z-20">
        <div className="text-sm font-black tracking-tighter">VARE<span className="text-[#EC008C]">WEB</span></div>
        <div className="flex flex-col gap-1">
          <div className="w-4 h-0.5 bg-white/50" />
          <div className="w-4 h-0.5 bg-white/50" />
        </div>
      </div>
      
      {/* Mini Hero */}
      <div className="px-4 py-10 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-[#EC008C]/20 blur-2xl rounded-full" />
        <h3 className="text-xl font-bold mb-3 leading-tight relative z-10 text-white">Future of Digital Innovation</h3>
        <p className="text-[10px] text-white/50 mb-5 px-2 relative z-10">Creating high-end digital solutions for modern brands and startups.</p>
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#EC008C] to-[#633585] text-[9px] font-bold shadow-lg shadow-[#EC008C]/20 relative z-10">
          Get Started <ChevronRight className="w-3 h-3" />
        </div>
      </div>

      {/* Mini Features Grid */}
      <div className="px-4 py-6 grid grid-cols-2 gap-3">
        {[
          { t: 'Branding', c: '#EC008C' },
          { t: 'Development', c: '#633585' },
          { t: 'SEO', c: '#EC008C' },
          { t: 'AI Ops', c: '#633585' }
        ].map((item, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-3 hover:bg-white/10 transition-colors">
            <div className="w-7 h-7 rounded-lg mb-3 flex items-center justify-center" style={{ backgroundColor: `${item.c}20` }}>
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.c }} />
            </div>
            <div className="text-[10px] font-bold mb-1">{item.t}</div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-white/30 rounded-full" style={{ width: '60%' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Mini Portfolio */}
      <div className="px-4 py-2">
        <p className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-3">Our Work</p>
        <div className="space-y-3">
          {[1, 2].map(i => (
            <div key={i} className="group relative aspect-video rounded-xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 left-3">
                <div className="h-2 w-16 bg-white/40 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Footer */}
      <div className="mt-8 px-4 py-6 border-t border-white/5 bg-white/[0.02]">
        <div className="flex justify-between items-center mb-4">
          <div className="text-[10px] font-black tracking-tighter">VARE<span className="text-[#EC008C]">WEB</span></div>
          <div className="flex gap-2">
            {[1, 2, 3].map(i => <div key={i} className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center border border-white/10"><div className="w-2 h-2 rounded-full bg-white/20" /></div>)}
          </div>
        </div>
        <p className="text-[8px] text-white/30 text-center">© 2026 Vareweb. All rights reserved.</p>
      </div>
    </div>
  );
}

function GHLDashboardScreen() {
  return (
    <div className="w-full h-full bg-[#0a0118] overflow-y-auto hide-scrollbar text-white">
      {/* Header */}
      <div className="px-4 pt-10 pb-4 flex items-center justify-between bg-[#110624] border-b border-white/5 sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#EC008C] flex items-center justify-center"><TrendingUp className="w-3.5 h-3.5 text-white" /></div>
          <span className="text-xs font-bold tracking-tight">GHL Automation</span>
        </div>
        <Bell className="w-4 h-4 text-white/40" />
      </div>

      <div className="p-4 space-y-4 pb-10">
        {/* Pipeline Value */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#633585]/30 to-[#EC008C]/10 border border-white/10 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-[#EC008C]/10 blur-2xl rounded-full" />
          <p className="text-[10px] text-white/50 uppercase tracking-widest mb-1">Pipeline Value</p>
          <h4 className="text-2xl font-black text-white">$124,500.00</h4>
          <div className="flex items-center gap-1 mt-2 text-green-400 text-[10px]">
            <TrendingUp className="w-3 h-3" /> <span>+12.5% this month</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <p className="text-[9px] text-white/40 mb-1">Total Leads</p>
            <p className="text-lg font-bold">1,284</p>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <p className="text-[9px] text-white/40 mb-1">Conversions</p>
            <p className="text-lg font-bold text-[#EC008C]">8.4%</p>
          </div>
        </div>

        {/* Automations List */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <p className="text-[10px] font-black uppercase tracking-widest text-white/30">LeadConnector Sync</p>
            <span className="text-[9px] text-[#EC008C] font-bold">Live</span>
          </div>
          <div className="space-y-2">
            {[
              { t: 'GHL Webhook Sync', s: 'Synced' },
              { t: 'Lead Follow-up AI', s: 'Running' },
              { t: 'SMS Booking Bot', s: 'Active' }
            ].map((auto, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-medium">{auto.t}</span>
                </div>
                <span className="text-[8px] px-2 py-0.5 rounded-full bg-white/10 text-white/60">{auto.s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Lead Card */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#EC008C] to-[#633585] flex items-center justify-center text-[10px] font-bold">JD</div>
            <div>
              <p className="text-[10px] font-bold">New Lead: John Doe</p>
              <p className="text-[8px] text-white/40">Source: Vareweb Form</p>
            </div>
            <div className="ml-auto w-7 h-7 rounded-full bg-[#EC008C]/10 flex items-center justify-center"><MessageCircle className="w-3.5 h-3.5 text-[#EC008C]" /></div>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 py-2 rounded-lg bg-[#EC008C] text-[9px] font-bold text-center">Auto-Reply Sent</div>
            <div className="flex-1 py-2 rounded-lg bg-white/10 text-[9px] font-bold text-center border border-white/10">View in GHL</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PhoneMockup() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const total = 5;
  const iRef = useRef<ReturnType<typeof setInterval>|null>(null);
  const [msgs, setMsgs] = useState<{role:string;text:string}[]>([]);
  const [typing, setTyping] = useState(false);

  const startAuto = useCallback(()=>{
    if(iRef.current) clearInterval(iRef.current);
    iRef.current = setInterval(()=>setActive(p=>(p+1)%total), 5000);
  },[]);

  useEffect(()=>{if(autoPlay) startAuto(); return()=>{if(iRef.current) clearInterval(iRef.current);};},[autoPlay,startAuto]);

  useEffect(()=>{
    if(active!==1) return;
    const allMsgs = [
      {role:'user',text:'How can Vareweb help my business?'},
      {role:'ai',text:'We build high-converting websites and boost SEO rankings to drive 10x more leads.'},
      {role:'user',text:'How fast can you deliver?'},
      {role:'ai',text:'Most projects launch within 2-4 weeks! 🚀'},
    ];
    setMsgs([]); setTyping(false);
    let idx = 0;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const add = () => {
      if (cancelled || idx >= allMsgs.length) return;
      const currentIdx = idx;
      const msg = allMsgs[currentIdx];
      if (!msg) return;
      setTyping(true);
      const delay = msg.role === 'ai' ? 1500 : 600;
      const t1 = setTimeout(() => {
        if (cancelled) return;
        setMsgs(p => [...p, msg]);
        setTyping(false);
        idx++;
        const t2 = setTimeout(add, 1200);
        timers.push(t2);
      }, delay);
      timers.push(t1);
    };
    const startTimer = setTimeout(add, 800);
    timers.push(startTimer);
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  },[active]);

  const goTo=(i:number)=>{setActive(i);setAutoPlay(false);setTimeout(()=>setAutoPlay(true),10000);};

  return (
    <div className="relative flex items-center justify-center">
      <div className="absolute w-[320px] h-[500px] bg-gradient-to-br from-[#EC008C]/30 via-[#633585]/20 to-transparent rounded-full blur-[100px] opacity-60 animate-pulse " />
      <div className="relative z-10">
        <button onClick={()=>goTo((active-1+total)%total)} className="absolute sm:-left-12 -left-10 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full dark:bg-white/10 bg-black backdrop-blur-md border border-white/20 flex items-center justify-center text-white dark:hover:text-white dark:hover:bg-white/20 hover:bg-black/80 transition-all" aria-label="Previous"><ChevronLeft className="w-4 h-4" /></button>
        <button onClick={()=>goTo((active+1)%total)} className="absolute -right-10 sm:-right-12 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full dark:bg-white/10 bg-black backdrop-blur-md border border-white/20 flex items-center justify-center text-white dark:hover:text-white dark:hover:bg-white/20 hover:bg-black/80 transition-all" aria-label="Next"><ChevronRight className="w-4 h-4" /></button>
        <div className="relative w-[260px] sm:w-[280px] h-[520px] sm:h-[560px] bg-[#1a1a2e] rounded-[44px] border-[3px] border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden" style={{boxShadow:'0 25px 80px rgba(0,0,0,0.5), 0 0 60px rgba(99,53,133,0.3), inset 0 1px 0 rgba(255,255,255,0.1)'}}>
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[100px] h-[28px] bg-black rounded-full z-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none z-10 rounded-[44px]" />
          <div className="relative w-full h-full overflow-hidden rounded-[40px]">
            {[0,1,2,3,4].map(i=>(
              <div key={i} className="absolute inset-0 transition-all duration-700 ease-in-out" style={{transform:`translateX(${(i-active)*100}%)`,opacity:active===i?1:0.3}}>
                {i===0 && <InstagramScreen />}
                {i===1 && <AIChatScreen messages={msgs} isTyping={typing} />}
                {i===2 && <GoogleSEOScreen />}
                {i===3 && <WebsiteTemplateScreen />}
                {i===4 && <GHLDashboardScreen />}
              </div>
            ))}
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[100px] h-1 bg-white/30 rounded-full z-20" />
        </div>
        <div className="flex justify-center gap-2 mt-5">
          {[0,1,2,3,4].map(i=><button key={i} onClick={()=>goTo(i)} className={`h-2 rounded-full transition-all duration-500 ${i===active?'w-7 bg-gradient-to-r from-[#EC008C] to-[#633585]':'w-2 dark:bg-white/60 bg-black hover:bg-black/80 dark:hover:bg-white/40'}`} aria-label={`Screen ${i+1}`} />)}
        </div>
      </div>
    </div>
  );
}


