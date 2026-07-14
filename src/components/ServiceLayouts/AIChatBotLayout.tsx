"use client";

import React, { useEffect, useRef, useState } from 'react';
import { ServiceData } from '../../app/services/[slug]/data';
import ServiceBlogSection from '../ServiceBlogSection';

type Msg = { id: number; role: 'user' | 'bot'; text: string };

export default function AIChatBotLayout({ service }: { service: ServiceData }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [typingRole, setTypingRole] = useState<'user' | 'bot' | null>(null);
  const counter = useRef(0);
  const demoRef = useRef<HTMLDivElement>(null);

  const chatScript: Msg[] = [
    { id: 1, role: 'user', text: "Hi - I need help booking an appointment." },
    { id: 2, role: 'bot', text: 'Sure - what day are you looking at?' },
    { id: 3, role: 'user', text: 'Next Tuesday in the afternoon.' },
    { id: 4, role: 'bot', text: 'I have 2:00 PM and 3:30 PM available. Which do you prefer?' },
    { id: 5, role: 'user', text: '2:00 PM please.' },
    { id: 6, role: 'bot', text: 'All set - appointment confirmed. You will get an email shortly.' },
  ];

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];

    function clearTimers() {
      timers.forEach((t) => window.clearTimeout(t));
      timers.length = 0;
    }

    async function runSequence(script: Msg[]) {
      setMessages([]);
      counter.current = 0;
      for (const m of script) {
        if (cancelled) return;
        // start typing for both user and bot
        setTyping(true);
        setTypingRole(m.role);
        const newId = ++counter.current;
        setMessages((p) => [...p, { id: newId, role: m.role, text: '' }] as Msg[]);

        // brief thinking pause
        await new Promise<void>((res) => {
          const id = window.setTimeout(() => res(), 350);
          timers.push(id as unknown as number);
        });

        const chars = Array.from(m.text);
        const charDelay = m.role === 'user' ? 40 : 60;
        for (let i = 0; i < chars.length; i++) {
          if (cancelled) return;
          await new Promise<void>((res) => {
            const jitter = Math.floor(Math.random() * 25) - 12;
            const id = window.setTimeout(() => res(), charDelay + jitter);
            timers.push(id as unknown as number);
          });
          if (cancelled) return;
          setMessages((prev) => prev.map((msg) => (msg.id === newId ? { ...msg, text: msg.text + chars[i] } : msg)));
        }

        setTyping(false);
        setTypingRole(null);

        // small pause after finishing
        await new Promise<void>((res) => {
          const id = window.setTimeout(() => res(), 350);
          timers.push(id as unknown as number);
        });
      }
    }

    runSequence(chatScript);

    return () => {
      cancelled = true;
      setTyping(false);
      clearTimers();
    };
  }, []);

  return (
    <>
    <section className="py-20 bg-white dark:bg-[#0a0612]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-12">
          <div>
            <div className="text-xs text-vare-purple-light uppercase tracking-widest font-black mb-3">{service.badge ?? 'Conversational AI'}</div>
            <h3 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-4">{service.title}</h3>
            <p className="text-black/80 dark:text-white/50 mb-6">{service.overviewP1}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {service.features.slice(0, 4).map((f, i) => (
                <div key={i} className="bg-white dark:bg-[#0a0612] shadow-sm border border-gray-100 dark:border-white/[0.06] p-4 rounded-2xl">
                  <div className="flex items-start gap-3">
                    <div className="w-34 h-12 rounded-full bg-gray-50 dark:bg-[#0f0820] flex items-center justify-center circle-icon">
                      <f.icon className="w-5 h-5 text-vare-purple-light" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-black dark:text-white">{f.title}</div>
                      <div className="text-xs text-black/80 dark:text-white/50 mt-1">{f.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <a href="/contact" className="px-6 py-3 rounded-2xl bg-vare-purple text-white font-black">Get Started</a>
              <button onClick={() => demoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })} className="px-6 py-3 rounded-2xl bg-gray-50 dark:bg-[#0f0820] text-black dark:text-white font-black">See Demo</button>
            </div>
          </div>

          <div ref={demoRef}>
            <div className="bg-gray-50 dark:bg-[#0f0820] p-6 rounded-3xl border border-gray-200 dark:border-white/[0.08]">
              <div className="flex items-center justify-between mb-4">
                <div className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-white/[0.08] text-black dark:text-white font-black">Chat Bot</div>
                <div className="text-xs text-black/80 dark:text-white/50">Live Demo</div>
              </div>

              <div className="w-full rounded-2xl overflow-hidden border border-white/6 bg-[#061019] relative">
                {/* Wave / visual header */}
                <div className="relative h-24 overflow-hidden">
                  <svg className="absolute -top-6 left-0 w-[200%] h-40 wave-anim" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M0,30 C150,80 350,0 600,30 C850,60 1050,20 1200,40 L1200,120 L0,120 Z" fill="rgba(124,77,187,0.14)" />
                    <path d="M0,50 C200,10 400,90 600,50 C800,10 1000,80 1200,50 L1200,120 L0,120 Z" fill="rgba(91,45,158,0.06)" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-white/20 uppercase tracking-widest text-xs font-black">Chat Interface</div>
                  </div>
                </div>

                <div className="p-4 h-[40vh] md:h-[320px] overflow-auto">
                  <div className="space-y-3">
                    {messages.map((m) => (
                      <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-2xl max-w-[85%] md:max-w-[70%] ${m.role === 'user' ? 'bg-vare-purple text-white' : 'bg-white/[0.03] text-white/90'}`}>
                          {m.text}
                        </div>
                      </div>
                    ))}

                    {typing && (
                      <div className={`flex ${typingRole === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-2xl flex items-center ${typingRole === 'user' ? 'bg-vare-purple text-white' : 'bg-white/[0.03] text-white/90'}`}>
                          <span className="dot-pulse inline-block w-3 h-3 rounded-full bg-white/60 mr-1" />
                          <span className="dot-pulse inline-block w-3 h-3 rounded-full bg-white/40 mr-1" />
                          <span className="dot-pulse inline-block w-3 h-3 rounded-full bg-white/20" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 border-t border-white/6 bg-[#061019]/40">
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      readOnly
                      value="Ask me about bookings, pricing, or integrations..."
                      className="flex-1 min-w-0 p-3 rounded-2xl bg-transparent border border-white/6 text-white/50"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <ServiceBlogSection
      keyword="AI chatbot automation"
      heading="AI & Automation"
      accentText="Insights"
    />
    </>
  );
}
