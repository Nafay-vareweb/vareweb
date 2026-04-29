"use client";
import React, { useState } from "react";
import PageDecorations from "@/components/PageDecorations";
import ParticleBackground from "@/components/ParticleBackground";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((res) => setTimeout(res, 1200));
      toast.success("You're subscribed! Welcome to the VareWeb newsletter.");
      setEmail("");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-[70vh] flex flex-col justify-center items-center bg-background overflow-hidden">
      <PageDecorations />
      <ParticleBackground className="absolute inset-0 z-0" />
      <div className="absolute inset-0 z-0 mesh-gradient-purple pointer-events-none" aria-hidden="true" />
      <main className="relative z-10 w-full flex flex-col items-center px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <Badge className="glass-effect mb-6 px-5 py-2 text-base font-semibold tracking-wide flex items-center gap-2">
          <span role="img" aria-label="star">🌟</span> Stay Updated
        </Badge>
        <h1 className="hero-anim text-5xl sm:text-6xl lg:text-7xl font-black text-foreground leading-[0.85] text-center mb-6">
          Join the VareWeb Newsletter
        </h1>
        <p className="hero-anim text-lg md:text-xl text-muted-foreground text-center max-w-2xl mb-10">
          Get the latest digital trends, exclusive offers, and behind-the-scenes insights delivered straight to your inbox. No spam, ever.
        </p>
        <form
          onSubmit={handleSubmit}
          className="form-anim glass-card-accent rounded-[2.5rem] max-w-xl w-full mx-auto flex flex-col gap-6 p-10 sm:p-16 lg:p-20 shadow-xl border border-white/10 backdrop-blur-xl"
        >
          <label htmlFor="newsletter-email" className="text-sm font-semibold text-white/90 mb-1">
            Email Address
          </label>
          <Input
            id="newsletter-email"
            type="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            className="border-white/10 bg-white/5 text-white placeholder:text-white/30 rounded-xl px-4 py-3 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary"
            required
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-8 py-3 text-lg font-bold mt-2"
          >
            {isLoading ? "Subscribing..." : "Subscribe"}
          </Button>
          <p className="text-xs text-white/50 text-center mt-2">
            By subscribing you agree to our {" "}
            <a href="/privacy" className="underline hover:text-white/80">privacy policy</a>.
          </p>
        </form>
        <ul className="form-anim grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 max-w-2xl w-full">
          <li className="glass-effect rounded-2xl p-6 flex items-center gap-3 text-white/90">
            <span role="img" aria-label="check">✅</span> Early access to new features
          </li>
          <li className="glass-effect rounded-2xl p-6 flex items-center gap-3 text-white/90">
            <span role="img" aria-label="check">✅</span> Exclusive discounts & offers
          </li>
          <li className="glass-effect rounded-2xl p-6 flex items-center gap-3 text-white/90">
            <span role="img" aria-label="check">✅</span> Digital marketing tips
          </li>
          <li className="glass-effect rounded-2xl p-6 flex items-center gap-3 text-white/90">
            <span role="img" aria-label="check">✅</span> No spam, unsubscribe anytime
          </li>
        </ul>
      </main>
    </div>
  );
}
