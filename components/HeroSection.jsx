"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";

const HeroSection = () => {
  const imageRef = useRef(null);

  useEffect(() => {
    const imageElement = imageRef.current;
    if (!imageElement) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const scrollThreshold = 100;

      if (scrollPosition > scrollThreshold) {
        imageElement.classList.add("scrolled");
      } else {
        imageElement.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative w-full overflow-hidden pt-32 md:pt-48 pb-20 bg-background text-foreground">
      {/* Grid Background */}
      <div className="grid-background"></div>

      {/* Background glow */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="size-[600px] md:size-[900px] bg-gradient-to-r from-indigo-400/20 via-fuchsia-500/20 to-cyan-400/20 rounded-full blur-3xl opacity-50 animate-pulse" />
      </div>

      <div className="max-w-4xl mx-auto text-center px-6">
        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-cyan-500 bg-clip-text text-transparent animate-fade-in">
          Your AI Career Coach <br className="hidden sm:block" /> for Professional Success
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-lg md:text-xl text-muted-foreground animate-fade-in [animation-delay:200ms]">
          Unlock your potential with AI-powered guidance, interview preparation, and personalized insights — built to accelerate your career growth.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in [animation-delay:400ms]">
          <Link href="/dashboard">
            <Button
              size="default"
              className="relative group px-6 py-3 text-base font-medium rounded-full transition-all duration-300 bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white shadow-md hover:shadow-lg hover:scale-[1.05]"
            >
              <span className="relative z-10">Get Started</span>
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-fuchsia-400 via-cyan-400 to-indigo-400 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></span>
            </Button>
          </Link>

          <Link href="https://youtube.com" target="_blank">
            <Button
              size="default"
              className="relative group px-6 py-3 text-base font-medium rounded-full transition-all duration-300 bg-gradient-to-r from-cyan-500 via-sky-500 to-violet-500 text-white shadow-md hover:shadow-lg hover:scale-[1.05]"
            >
              <span className="relative z-10">Watch Demo</span>
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-indigo-400 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></span>
            </Button>
          </Link>
        </div>

        {/* Banner Image */}
        <div className="hero-image-wrapper mt-12 flex justify-center">
          <div ref={imageRef} className="hero-image">
            <Image
              src="/banner.jpeg"
              width={1280}
              height={720}
              alt="Banner Sensai"
              className="rounded-lg shadow-2xl border mx-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;




