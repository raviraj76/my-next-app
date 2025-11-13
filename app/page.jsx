"use client";

import { faqs } from "@/components/data/faqs";
import { features } from "@/components/data/features";
import { howItWorks } from "@/components/data/howItWorks";
import { testimonial } from "@/components/data/testimonial";
import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function Home() {
  return (
    <div className="relative overflow-hidden min-h-screen bg-gradient-to-b from-background via-slate-950/10 to-background">

      {/* GLOBAL BACKGROUND GRID */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.04)_1px,_transparent_0)] bg-[length:40px_40px]" />

      {/* HERO SECTION */}
      <HeroSection />

      {/* ================= HR TOOLS PREMIUM SECTION ================= */}
         <section className="relative py-20 px-6 md:px-12 lg:px-24">

  {/* Background Glow */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-br 
    from-primary/10 via-fuchsia-500/10 to-purple-600/10 
    blur-3xl opacity-40" 
  />

  {/* Heading */}
  <div className="text-center mb-10">
    <h2
      className="
        text-4xl md:text-5xl font-extrabold tracking-tight
        bg-clip-text text-transparent bg-gradient-to-r
        from-primary via-fuchsia-500 to-purple-600
      "
    >
      HR Tools — Smart AI Career Boost
    </h2>

    <p className="text-muted-foreground mt-3 max-w-xl mx-auto text-base md:text-lg">
      Instantly analyze ATS score, skill match %, missing keywords, and resume improvements.
    </p>
  </div>

  {/* Compact Center Card */}
  <div className="max-w-xl mx-auto">
    <div
      className="
        group relative p-[1.5px] rounded-2xl overflow-hidden
        bg-gradient-to-r from-primary/40 via-fuchsia-500/40 to-purple-600/40
        hover:from-primary hover:via-fuchsia-500 hover:to-purple-600
        transition-all duration-500 shadow-xl
      "
    >
      {/* Inner Card */}
      <div
        className="
          bg-black/40 backdrop-blur-xl rounded-2xl p-8
          border border-white/10 group-hover:border-white/20
          transition-all duration-500
        "
      >
        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
          AI-Powered Resume & Job Match Analyzer
        </h3>

        {/* Description */}
        <p className="text-sm md:text-base text-muted-foreground mb-7 leading-relaxed">
          Paste your resume and job description to get instant ATS analysis,
          job-match score, missing keywords, and improvement suggestions.
        </p>

        {/* ⭐ Polished Premium Button (Updated & Centered) */}
       <div className="flex justify-center">
  <Link
    href="/hr-tools"
    className="
      relative inline-flex items-center gap-2 
      px-5 py-2.5 rounded-full
      text-white text-sm md:text-base font-semibold
      bg-gradient-to-r from-purple-600 via-fuchsia-500 to-primary
      shadow-lg hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]
      hover:scale-[1.04] active:scale-[0.97]
      transition-all duration-300
      group overflow-hidden
    "
  >
    {/* Button Text */}
    <span className="relative z-10 tracking-wide">Use HR Tools</span>

    {/* Shine Effect */}
    <span
      className="
        absolute inset-0 bg-gradient-to-r
        from-white/20 via-transparent to-transparent
        opacity-0 group-hover:opacity-60
        blur-lg transition-all duration-700
        -translate-x-10 group-hover:translate-x-10
      "
    />

    {/* Glow Border */}
    <span
      className="
        absolute inset-0 rounded-full
        border border-white/10 group-hover:border-white/40
        transition-all duration-300
      "
    />
  </Link>
</div>


      </div>
    </div>
  </div>
</section>


      {/* ================= END HR TOOLS PREMIUM SECTION ================= */}

      {/* PREMIUM FEATURES SECTION */}
      <section className="relative py-24 px-6 md:px-12 lg:px-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-primary/10 via-transparent to-purple-500/10 blur-3xl opacity-40" />

        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-fuchsia-500 to-purple-600">
            Premium Features for Career Excellence
          </h2>
          <p className="text-lg text-muted-foreground mt-5 max-w-2xl mx-auto">
            Elevate your career with tools built for professionals — powerful, elegant, efficient.
          </p>
        </div>

        <div className="grid gap-10 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative group rounded-2xl p-[2px] bg-gradient-to-r from-primary/40 via-fuchsia-500/40 to-purple-600/40 hover:from-primary hover:via-fuchsia-500 hover:to-purple-600 transition-all duration-500"
            >
              <Card className="relative h-full bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-500 shadow-[0_0_20px_rgba(168,85,247,0.15)] group-hover:shadow-[0_0_40px_rgba(168,85,247,0.25)]">
                <CardContent className="flex flex-col items-start space-y-5 p-8">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-primary/20 via-fuchsia-500/20 to-purple-600/20 text-primary text-4xl group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-fuchsia-400 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="text-center mt-24">
          <Button
            size="sm"
            className="relative overflow-hidden text-base font-medium px-7 py-3 rounded-full bg-gradient-to-r from-primary via-fuchsia-500 to-purple-600 hover:opacity-90 transition-all shadow-md hover:shadow-lg"
          >
            <span className="relative z-10 tracking-wide">Get Started Now</span>
          </Button>

          <p className="text-muted-foreground mt-4 text-sm">
            Start building your future today — take the first step.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="relative py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-background via-slate-900/40 to-background">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-primary/10 via-transparent to-purple-500/10 blur-3xl opacity-40" />

        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-fuchsia-500 to-purple-600 mb-6">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Four Simple Steps to Accelerate Your Career Growth
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {howItWorks.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center group bg-black/40 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:scale-105 hover:border-primary/30 transition-all duration-500 shadow-[0_0_15px_rgba(139,92,246,0.15)] hover:shadow-[0_0_25px_rgba(139,92,246,0.25)]"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 via-fuchsia-500/20 to-purple-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-fuchsia-400 transition-colors">
                {item.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section className="relative py-24 px-6 md:px-12 lg:px-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-primary/10 via-transparent to-purple-500/10 blur-3xl opacity-40" />

        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-fuchsia-500 to-purple-600">
            What Our Users Say
          </h2>

          <p className="text-lg text-muted-foreground mt-5 max-w-2xl mx-auto">
            Real experiences from professionals who’ve achieved success using our AI-powered platform.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {testimonial.map((user, index) => (
            <Card
              key={index}
              className="relative bg-black/40 backdrop-blur-xl border border-white/10 hover:border-primary/30 transition-all duration-500 rounded-2xl shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]"
            >
              <CardContent className="p-8 flex flex-col items-center text-center space-y-5">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-fuchsia-500 to-purple-600 blur-md opacity-30"></div>
                  <Image
                    src={user.image}
                    alt={user.author}
                    width={80}
                    height={80}
                    className="rounded-full border border-primary/40 shadow-md relative z-10 object-cover"
                  />
                </div>

                <div className="space-y-1">
                  <h4 className="font-semibold text-white text-lg">{user.author}</h4>
                  <p className="text-sm text-muted-foreground">
                    {user.role}{" "}
                    <span className="text-xs text-muted-foreground/70">@ {user.company}</span>
                  </p>
                </div>

                <blockquote className="text-muted-foreground italic leading-relaxed text-sm">
                  “{user.quote}”
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="relative py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-background via-slate-900/40 to-background">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-primary/10 via-transparent to-purple-500/10 blur-3xl opacity-40" />

        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-fuchsia-500 to-purple-600 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">
            Find answers to common questions about our platform
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-black/40 backdrop-blur-lg rounded-xl border border-white/10 hover:border-primary/30 transition-all"
              >
                <AccordionTrigger className="px-6 py-4 text-left text-white hover:text-fuchsia-400">
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent className="px-6 pb-4 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>

              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-32 px-6 md:px-12 lg:px-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-primary/10 via-purple-500/10 to-fuchsia-500/10 blur-3xl opacity-50" />

        <div className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-fuchsia-500 to-purple-600">
            Ready to Accelerate Your Career?
          </h2>

          <p className="text-muted-foreground text-lg max-w-xl">
            Join thousands of professionals who are building smarter careers with AI-powered guidance.
          </p>
          <Button
            className="px-6 py-3 text-sm font-medium rounded-full bg-gradient-to-r from-primary via-fuchsia-500 to-purple-600 hover:scale-[1.04] hover:opacity-90 shadow-md hover:shadow-lg transition-all"
          >
            Start Your Journey
          </Button>
        </div>
      </section>

    </div>
  );
}
