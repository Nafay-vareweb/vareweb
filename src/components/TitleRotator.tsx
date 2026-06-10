"use client";

import { useEffect } from "react";

const phrases = [
  "Premium Web Design & Digital Agency",
  "Performance-First Websites",
  "Branding That Converts",
  "SEO & Growth Systems",
  "AI-Powered Marketing",
  "Conversion Optimization Experts",
];

export default function TitleRotator() {
  useEffect(() => {
    let currentIndex = 0;

    const updateTitle = () => {
      document.title = `VareWeb | ${phrases[currentIndex]}`;
      currentIndex = (currentIndex + 1) % phrases.length;
    };

    updateTitle();
    const intervalId = window.setInterval(updateTitle, 5000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return null;
}
