"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Book, Cpu, ShieldCheck, Zap, Target, Gem, ChevronRight,
  FileText, Globe, ArrowLeft, Users, Sparkles, Eye,
  Brain, Layers, Briefcase, Rocket, Layout,
  Database, Star, Award, MessageSquare, Shield, Menu, X,
  BarChart3, GitBranch, TrendingUp, Heart,
  AlertCircle, Palette, Wand2, MousePointer, Settings2, Mail, Bot, Moon,
  Wifi, WifiOff, SignalLow, Search
} from "lucide-react";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/common/ThemeToggle";

const Documentation = () => {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSelect = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${id}`);
      }
    }
    if (mobileNav) setMobileNav(false);
  };

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            setActiveSection(hash);
          }
        }, 100);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

    const navGroups = [
    {
      label: "Getting Started",
      items: [
        { id: "overview", icon: <Rocket size={16} />, label: "Platform Overview" },
        { id: "career-pipeline", icon: <Layers size={16} />, label: "🔄 8-Layer Career Lifecycle" },
        { id: "master-profile", icon: <Gem size={16} />, label: "💎 Master Profile vs Resumes" },
        { id: "setup", icon: <Zap size={16} />, label: "Quick Setup (3 Min)" },
      ]
    },
    {
      label: "Architecture & Tech",
      items: [
        { id: "structure-constitution", icon: <Layers size={16} />, label: "🏛️ Master Constitution (STRUCTURE.md)" },
        { id: "doc-standards", icon: <FileText size={16} />, label: "⚡ Token & AI Docs Standard" },
        { id: "design-system-v2", icon: <Palette size={16} />, label: "🎨 Light Design System v2.0" },
        { id: "resume-intelligence-v5", icon: <Cpu size={16} />, label: "🧠 Resume Intelligence v5.0" },
        { id: "project-structure", icon: <Layers size={16} />, label: "Project Structure" },
        { id: "technology", icon: <Cpu size={16} />, label: "Tech Stack Overview" },
        { id: "bff", icon: <Layers size={16} />, label: "Backend For Frontend (BFF)" },
        { id: "ai-gateway", icon: <ShieldCheck size={16} />, label: "Enterprise AI Gateway" },
        { id: "theme-engine", icon: <Palette size={16} />, label: "🎨 Theme Engine v4.0" },
      ]
    },
    {
      label: "Core Features",
      items: [
        { id: "ats", icon: <Target size={16} />, label: "ATS v2.0 Micro-SaaS Engine" },
        { id: "coach", icon: <Brain size={16} />, label: "AI Career Coach & Debrief HUD" },
        { id: "cover-letter", icon: <MessageSquare size={16} />, label: "AI Cover Letters" },
        { id: "portfolio", icon: <Globe size={16} />, label: "Live Portfolio & SEO" },
        { id: "shareable-links", icon: <Globe size={16} />, label: "Public Shareable Links" },
        { id: "document-identity", icon: <FileText size={16} />, label: "Document Identity" },
        { id: "currently-learning", icon: <TrendingUp size={16} />, label: "🧠 Skills Engine & Learning" },
        { id: "profile", icon: <Layout size={16} />, label: "User Profile & Dashboard" },
        { id: "ai-representative", icon: <Bot size={16} />, label: "🤖 AI Representative" },
        { id: "ai-representative-v2", icon: <Bot size={16} />, label: "🤖 AI Rep — Deep Dive" },
      ]
    },
    {
      label: "Intelligence Hub",
      items: [
        { id: "six-engines", icon: <Cpu size={16} />, label: "⚙️ Six Coordinated Career Engines" },
        { id: "recruiter-simulation", icon: <Eye size={16} />, label: "⏱️ 6-Second Recruiter Simulation" },
        { id: "magic-import", icon: <Sparkles size={16} />, label: "Magic AI Import & Parser Matrix" },
        { id: "intent-mode", icon: <Zap size={16} />, label: "AI Intent Mode" },
        { id: "job-matcher", icon: <Target size={16} />, label: "Job Matcher (JD Analysis)" },
        { id: "resume-audit", icon: <ShieldCheck size={16} />, label: "Resume Intelligence Audit" },
      ]
    },
    {
      label: "Security & Privacy",
      items: [
        { id: "security-v7", icon: <ShieldCheck size={16} />, label: "🛡️ Security v7.5 — Zero-Trust & MFA" },
        { id: "telemetry-privacy", icon: <Eye size={16} />, label: "👁️ Recruiter Telemetry & Privacy" },
        { id: "custom-domains", icon: <Globe size={16} />, label: "🌐 Custom Domain & DNS Setup" },
        { id: "helmet", icon: <Shield size={16} />, label: "Helmet Middleware" },
        { id: "disposable-email", icon: <Mail size={16} />, label: "Disposable Email Blocking" },
        { id: "security-v6", icon: <ShieldCheck size={16} />, label: "🔐 Security v6.0" },
        { id: "device-fingerprint", icon: <Mail size={16} />, label: "📱 Device Fingerprint & Alert Email" },
      ]
    },
    {
      label: "Themes & Visual FX",
      items: [
        { id: "themes", icon: <Palette size={16} />, label: "All 13 Portfolio Themes" },
        { id: "resume-templates", icon: <Layout size={16} />, label: "12 Resume PDF Templates" },
        { id: "noir", icon: <Moon size={16} />, label: "🌑 NOIR (Flagship)" },
        { id: "monograph", icon: <FileText size={16} />, label: "🖋️ MONOGRAPH (Premium)" },
        { id: "oriental-luxe", icon: <Wand2 size={16} />, label: "🕌 ORIENTAL LUXE" },
        { id: "aura-dark", icon: <Sparkles size={16} />, label: "✨ AURA DARK" },
        { id: "terminal-dark", icon: <Cpu size={16} />, label: "💻 TERMINAL DARK" },
        { id: "cyber-neon", icon: <Zap size={16} />, label: "🟢 CYBER NEON" },
        { id: "apex", icon: <Award size={16} />, label: "🏆 APEX (Minimalist)" },
        { id: "particles", icon: <MousePointer size={16} />, label: "Interactive Particles FX" },
      ]
    },
    {
      label: "UI & Performance",
      items: [
        { id: "universal-navbar", icon: <Layout size={16} />, label: "Universal Floating Navbar" },
        { id: "footer-branding", icon: <Globe size={16} />, label: "Footer Branding" },
        { id: "perf-optimizations", icon: <Zap size={16} />, label: "⚡ Frontend Performance" },
        { id: "network-status", icon: <Wifi size={16} />, label: "🌐 Network Resiliency & Offline UI" },
      ]
    },
    {
      label: "Business & Economy",
      items: [
        { id: "diamonds", icon: <Gem size={16} />, label: "Diamond Economy" },
        { id: "diamond-architecture", icon: <Gem size={16} />, label: "💎 Complete Pricing Matrix" },
        { id: "competitors", icon: <Award size={16} />, label: "Why We Stand Out" },
        { id: "recruiter", icon: <Briefcase size={16} />, label: "For Recruiters & HR" },
      ]
    },
    {
      label: "Resources",
      items: [
        { id: "tips", icon: <Star size={16} />, label: "Pro Tips (90+ Score)" },
        { id: "faq", icon: <Book size={16} />, label: "FAQ" },
        { id: "roadmap", icon: <TrendingUp size={16} />, label: "Future Roadmap" },
      ]
    },
  ];

  // ─── CONTENT SECTIONS ───
  const content = {
    
    "career-pipeline": (
      <>
        <DocHeader title="The 8-Layer Career Lifecycle: From Resume to Offer" badge="Core Pipeline Architecture" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          CVify Pro is engineered around an integrated <strong className="text-slate-900 dark:text-white">8-Layer Career Pipeline</strong>. Individual features (ATS, Resume Builder, Portfolio, Cover Letters) are not isolated tools — they operate as coordinated stages in a closed-loop hiring lifecycle.
        </p>

        <SectionTitle>The 8-Stage Lifecycle Diagram</SectionTitle>
        <pre className="font-mono text-[10px] md:text-xs bg-slate-950 border border-slate-800 p-5 rounded-2xl overflow-x-auto leading-relaxed text-emerald-400 mb-8">
{`[Stage 1: Master Profile] ──▶ Single Source of Truth (SSOT) living career asset
         │
         ▼
[Stage 2: AI Analysis]    ──▶ 9-Stage AST Parsing Pipeline (see Resume Intelligence v5.0)
         │
         ▼
[Stage 3: ATS Alignment]  ──▶ Keyword Gap Matching against Target Job Descriptions
         │
         ▼
[Stage 4: Cover Letter]   ──▶ Tailored Executive Narratives matched to Company & Role
         │
         ▼
[Stage 5: Portfolio Lab]  ──▶ SEO-Optimized Web Presence with Live GitHub Telemetry
         │
         ▼
[Stage 6: Job Matching]   ──▶ JD-to-Profile Calibration & Qualification Benchmarking
         │
         ▼
[Stage 7: AI Coach & HUD] ──▶ Loophole Identification & 6-Second Recruiter Simulation
         │
         ▼
[Stage 8: Offer & Land]   ──▶ High-Confidence Application Delivery with Verified Proof`}
        </pre>

        <SectionTitle>Why the Coordinated Pipeline Matters</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Layers size={18} />} color="emerald" title="Unified Career Data"
            desc="ATS findings and improvement suggestions can be directly applied to your Master Profile, which in turn updates your live Portfolio and recalibrates your AI Representative." />
          <InfoCard icon={<Brain size={18} />} color="blue" title="Continuous Feedback Loop"
            desc="ATS Scan ➔ Loophole Checklist ➔ Apply AI Coach Fixes ➔ Profile Rescan ➔ Quantified Score Improvement." />
        </div>
      </>
    ),

    "master-profile": (
      <>
        <DocHeader title="Master Profile Architecture vs. Derived Resumes" badge="Data Model" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          In CVify Pro, the <strong className="text-slate-900 dark:text-white">Master Profile</strong> is a permanent, living career database. Resumes, portfolios, cover letters, and AI knowledge bases are lightweight, specialized <strong className="text-emerald-500">projections</strong> derived from this single source of truth.
        </p>

        <SectionTitle>Master Profile Entity Relationship</SectionTitle>
        <pre className="font-mono text-[10px] md:text-xs bg-slate-950 border border-slate-800 p-5 rounded-2xl overflow-x-auto leading-relaxed text-blue-400 mb-8">
{`                     ┌───────────────────────────────────┐
                     │       MASTER PROFILE (SSOT)       │
                     │  All verified career history,     │
                     │  skills, metrics, and GitHub stats│
                     └─────────────────┬─────────────────┘
                                       │
         ┌─────────────────────────────┼─────────────────────────────┐
         ▼                             ▼                             ▼
┌──────────────────┐          ┌──────────────────┐          ┌──────────────────┐
│ Tailored Resumes │          │ Web Portfolio    │          │ AI Representative│
│ Role-specific    │          │ 13 live themes,  │          │ Verified Q&A,    │
│ ATS projections  │          │ custom domain DNS│          │ candidate proof  │
└──────────────────┘          └──────────────────┘          └──────────────────┘`}
        </pre>

        <SectionTitle>Architectural Distinction</SectionTitle>
        <ComparisonTable items={[
          { left: "Master Profile", right: "Full career timeline, all projects, private notes, comprehensive skill taxonomy." },
          { left: "Derived Resume", right: "Targeted 1-2 page projection customized for a specific Job Description." },
          { left: "Live Portfolio", right: "Interactive web presentation designed for human recruiter evaluation." },
          { left: "AI Knowledge Base", right: "Vectorized embeddings used by AI Representative to cite candidate evidence." },
        ]} />
      </>
    ),

    "six-engines": (
      <>
        <DocHeader title="The Six Coordinated AI Career Engines" badge="Platform Engine Architecture" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          CVify Pro hosts 6 autonomous, specialized AI and deterministic processing engines operating under a unified Career Operating System.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Target size={18} />} color="emerald" title="1. ATS Intelligence Engine"
            desc="Hybrid evaluation combining deterministic heuristic scoring (40% Completeness, 35% Quantification, 25% Impact Verbs) with semantic LLM validation." />
          <InfoCard icon={<Brain size={18} />} color="purple" title="2. AI Career Coach & Debrief HUD"
            desc="Generates prescriptive loophole checklists, concrete bullet rewrites, and 6-second recruiter first-impression simulations." />
          <InfoCard icon={<Globe size={18} />} color="blue" title="3. Portfolio Theme Engine v4.0"
            desc="Pluggable 5-layer rendering pipeline hosting 13 modern themes with zero monolithic coupling." />
          <InfoCard icon={<Bot size={18} />} color="cyan" title="4. AI Candidate Representative"
            desc="Candidate-grounded representative bot citing verified GitHub commits and project repositories to answer recruiter questions." />
          <InfoCard icon={<Cpu size={18} />} color="amber" title="5. Job Description Matcher"
            desc="Parses employer job postings to compute stack alignment percentages and identify exact missing keywords." />
          <InfoCard icon={<FileText size={18} />} color="red" title="6. Resume Studio & AST Sync"
            desc="Bidirectional sync between visual drag-and-drop builder, structured JSON AST, and vector PDF template engines." />
        </div>
      </>
    ),

    "recruiter-simulation": (
      <>
        <DocHeader title="6-Second Recruiter First-Impression Simulation" badge="Recruiter Intelligence" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          While ATS engines check machine compliance, human recruiters scan resumes in <strong className="text-slate-900 dark:text-white">6 to 10 seconds</strong>. CVify Pro's Recruiter Simulation engine analyzes visual hierarchy, headline strength, and skimming friction.
        </p>

        <SectionTitle>Recruiter Review Metric Weights</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-center">
            <span className="text-2xl font-black text-emerald-500">2.5s</span>
            <p className="font-bold text-sm text-slate-900 dark:text-white mt-1">Header & Title Match</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Headline clarity and seniority alignment</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-center">
            <span className="text-2xl font-black text-blue-500">2.0s</span>
            <p className="font-bold text-sm text-slate-900 dark:text-white mt-1">Current Company & Role</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Recent career trajectory and tenure</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-center">
            <span className="text-2xl font-black text-purple-500">1.5s</span>
            <p className="font-bold text-sm text-slate-900 dark:text-white mt-1">Quantified Proof</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Numbers, percentages, and metrics scanning</p>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-500 italic mt-2 mb-6">
          ⚠️ Note: The time breakdowns above reflect <strong>CVify Pro's internal analytical scoring model</strong> — not a universal law of recruiter behavior. They are derived from UX research on visual skimming patterns and used by CVify's simulation algorithm to weight resume elements. Actual recruiter behavior varies by industry, seniority, and role.
        </p>
      </>
    ),

    "custom-domains": (
      <>
        <DocHeader title="Custom Domain & DNS Setup Guide" badge="Portfolio Deployment" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          CVify Pro allows users to map their personal domain (<code className="text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-lg text-xs">yourname.com</code>) directly to their live portfolio with automated SSL certificates.
        </p>

        <SectionTitle>DNS Configuration Steps</SectionTitle>
        <Steps items={[
          { step: "1", title: "Add CNAME Record", desc: "In your domain registrar (Namecheap, GoDaddy, Cloudflare), point CNAME 'www' or '@' to 'cname.cvifypro.vercel.app'." },
          { step: "2", title: "Enter Domain in Dashboard", desc: "Go to Profile Settings ➔ Custom Domain and enter your full domain name." },
          { step: "3", title: "Automated SSL Issuance", desc: "Our edge network provisions an automated Let's Encrypt SSL certificate within 2-5 minutes." },
          { step: "4", title: "Live Verification", desc: "Status badge turns green 'Connected' and your custom domain goes live worldwide." },
        ]} />
      </>
    ),

    "telemetry-privacy": (
      <>
        <DocHeader title="Recruiter Telemetry & Candidate Privacy Shield" badge="Privacy & Telemetry" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          CVify Pro provides real-time recruiter visit analytics while enforcing strict candidate privacy safeguards.
        </p>

        <SectionTitle>Telemetry Data Scope</SectionTitle>
        <ComparisonTable items={[
          { left: "Tracked Metrics", right: "Total profile views, unique company visits, resume downloads, outreach CTA clicks." },
          { left: "Excluded / NOT Tracked", right: "Personal visitor PII, invasive keystroke logging, unauthorized cross-site tracking." },
          { left: "Candidate Controls", right: "One-click profile stealth mode, search indexing toggle, telemetry pause." },
          { left: "Data Retention", right: "Aggregated 90-day rolling window with automated pruning on account closure." },
        ]} />
      </>
    ),

    "diamond-architecture": (
      <>
        <DocHeader title="The Diamond Economy: Transparent Zero-Subscription Model" badge="Monetization Architecture" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          CVify Pro rejects predatory recurring monthly subscriptions. Candidates only pay for the exact compute and AI tokens they consume via transparent Diamond top-ups.
        </p>

        <SectionTitle>Feature Compute & Diamond Matrix</SectionTitle>
        <div className="overflow-x-auto my-6">
          <table className="w-full text-left text-xs border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden">
            <thead className="bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white font-black uppercase tracking-wider">
              <tr>
                <th className="p-3 border-b border-slate-200 dark:border-white/10">Feature</th>
                <th className="p-3 border-b border-slate-200 dark:border-white/10">Diamond Cost</th>
                <th className="p-3 border-b border-slate-200 dark:border-white/10">Free Allowance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/5 text-slate-600 dark:text-slate-300 font-medium">
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">Profile & Resume Editing</td>
                <td className="p-3 text-emerald-500 font-black">0 💎 (100% Free)</td>
                <td className="p-3">Unlimited forever</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">Vector PDF Export</td>
                <td className="p-3 text-emerald-500 font-black">0 💎 (100% Free)</td>
                <td className="p-3">Unlimited standard downloads</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">Magic AI Resume Import</td>
                <td className="p-3 text-amber-500 font-black">30 💎</td>
                <td className="p-3">Initial signup bonus (100 💎)</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">Full AI ATS Scan & Audit</td>
                <td className="p-3 text-amber-500 font-black">50 💎</td>
                <td className="p-3">First same-day rescan within 24h is FREE</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">Subsequent Rescan (24h+ or 2nd+)</td>
                <td className="p-3 text-amber-500 font-black">25 💎</td>
                <td className="p-3">50% discounted follow-up price</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">AI Cover Letter Studio</td>
                <td className="p-3 text-amber-500 font-black">30 💎</td>
                <td className="p-3">Tailored to company & JD</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">AI Intent Command Bar</td>
                <td className="p-3 text-amber-500 font-black">30 💎</td>
                <td className="p-3">Natural language editing</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),

    overview: (
      <>
        <DocHeader title="Platform Overview" badge="Introduction" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-8">
          CVify Pro is not just a resume builder — it is a <strong className="text-text-primary">Career Intelligence Ecosystem</strong>.
          The platform solves the "Black Box" problem of Applicant Tracking Systems by giving users a real-time, AI-backed auditor
          that mimics Fortune 500 hiring pipelines. The architecture prioritizes <em>Aesthetics, Agency, and Authority</em>.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InfoCard icon={<Target size={18} />} color="emerald" title="For Job Seekers"
            desc="Build ATS-friendly resumes, generate targeted cover letters, and host a live, SEO-optimized digital portfolio with zero coding. Get honest, empathetic feedback that helps you grow." />
          <InfoCard icon={<Briefcase size={18} />} color="blue" title="For Recruiters"
            desc="View candidates with verified GitHub data, actual project proof, transparent AI-matched skill alignments, and a 6-second first impression verdict. No more guessing." />
          <InfoCard icon={<Brain size={18} />} color="purple" title="Context-Aware Intelligence"
            desc="The AI adapts scoring, keywords, and coaching tone based on experience level (Fresher → Senior) and market mode (Standard, Pakistan HR, Freelance, Remote)." />
          <InfoCard icon={<Shield size={18} />} color="amber" title="Anti-Hallucination Engine"
            desc="6 strict rules ensure AI feedback only references actual resume content (no invention). Rules include: cite existing bullets, no fabricated metrics, no invented companies. Hybrid scoring (AI × 0.6 + Server × 0.4) prevents random score inflation." />
        </div>
      </>
    ),

    setup: (
      <>
        <DocHeader title="Quick Setup (3 Min)" badge="Getting Started" />
        <Steps items={[
          { step: "1", title: "Create Account", desc: "Click \"Signup\" and verify your professional email. You'll receive 100 free diamonds to start." },
          { step: "2", title: "Complete Your Profile", desc: "Add your name, headline, professional summary, work experience, education, and skills in Profile Settings." },
          { step: "3", title: "Sync GitHub (Optional)", desc: "Connect your GitHub URL to automatically pull repo counts, languages, and contribution stats into your portfolio." },
          { step: "4", title: "Go Live!", desc: "Your Public Portfolio is instantly live at cvifypro.vercel.app/p/your-username — share it with recruiters!" },
        ]} />
      </>
    ),

    "magic-import": (
      <>
        <DocHeader title="Magic AI Import" badge="Intelligence Hub" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          Don't start from scratch. Our <strong className="text-primary">Magic AI Import</strong> extracts PDF or DOCX resumes cleanly and hydrates a structured CVify Pro resume &amp; profile using <strong className="text-text-primary">Gemini 3.5 Flash-Lite (@google/genai)</strong> with automatic deterministic fallback.
        </p>
        <SectionTitle>Key Features</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Brain size={18} />} color="blue" title="3-Tier Extraction + AI Hydration"
            desc="Extracts PDF text via unpdf → pdf2json → stream fallback (and mammoth for DOCX), then maps Experience, Education, Projects, and Skills with Gemini 3.5 Flash-Lite and Zod validation." />
          <InfoCard icon={<Zap size={18} />} color="emerald" title="Deterministic Offline Fallback"
            desc="If AI parsing fails or is unavailable, ResumeParserService automatically switches to DeterministicResumeParser + SkillNormalizer without dropping uploaded file data." />
        </div>
        <SectionTitle>How to Use</SectionTitle>
        <Steps items={[
          { step: "1", title: "Open Resume Builder", desc: "Click the 'Magic Import' button in the builder header or Job Matcher." },
          { step: "2", title: "Upload File", desc: "Select your digital PDF or DOCX resume (Max 5MB)." },
          { step: "3", title: "AI & Rule Mapping", desc: "Server extracts text, cleans watermarks, normalizes skills, and hydrates your builder state (AI mode: 30 💎)." },
        ]} />
      </>
    ),

    "intent-mode": (
      <>
        <DocHeader title="AI Intent Mode" badge="Intelligence Hub" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          The <strong className="text-primary">Intelligence Command Bar</strong> allows you to optimize your resume using natural language. No more manual editing — just tell the AI what you want.
        </p>
        <SectionTitle>Example Commands</SectionTitle>
        <div className="space-y-3 mb-8">
          {[
            { cmd: "Rewrite my summary to sound more like a CEO", icon: <TrendingUp size={14} /> },
            { cmd: "Optimize my bullets for a Google Frontend role", icon: <Target size={14} /> },
            { cmd: "Make my experience section sound more technical", icon: <Cpu size={14} /> },
            { cmd: "Highlight my leadership skills in all bullet points", icon: <Users size={14} /> },
          ].map((item, i) => (
            <div key={i} className="p-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-2xl flex items-center gap-4 text-sm italic font-medium text-slate-600 dark:text-slate-300">
              <span className="text-primary">{item.icon}</span> "{item.cmd}"
            </div>
          ))}
        </div>
        <SectionTitle>Pricing & Logic</SectionTitle>
        <p className="text-slate-600 dark:text-slate-400 text-[13px] leading-relaxed mb-4">
          Every execution costs <strong className="text-primary">30 💎</strong>. The AI analyzes your entire resume context before applying the requested changes to ensure consistency.
        </p>
      </>
    ),

    "job-matcher": (
      <>
        <DocHeader title="Job Matcher (JD Analysis)" badge="Intelligence Hub" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          The <strong className="text-primary">Job Matcher</strong> mimics a real Applicant Tracking System (ATS). It audits your resume against a specific job description to find missing keywords and gaps.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<Target size={16} />} color="red" title="Compatibility Score" desc="A real-time percentage score showing how well you match the JD." />
          <InfoCard icon={<AlertCircle size={16} />} color="amber" title="Keyword Gaps" desc="Identifies exactly which skills or tools are missing from your profile." />
        </div>
        <SectionTitle>Usage Guide</SectionTitle>
        <Steps items={[
          { step: "1", title: "Select Matcher Tab", desc: "Go to the 'Matcher' section in the Resume Builder." },
          { step: "2", title: "Paste JD", desc: "Paste the job requirements from LinkedIn or any job board." },
          { step: "3", title: "Analyze", desc: "Click 'Analyze Job Match' (50 💎). You'll get a detailed strategy report." },
        ]} />
      </>
    ),

    "resume-audit": (
      <>
        <DocHeader title="Resume Intelligence Audit" badge="Intelligence Hub" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          The <strong className="text-primary">Resume Intelligence Audit</strong> is a dual-mode validation engine designed to evaluate resumes dynamically. It bridges the gap between static content writing and modern ATS criteria, ensuring your resume meets recruiter expectations instantly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Zap size={18} />} color="emerald" title="Zero-Latency Live Scoring"
            desc="Heuristic client-side algorithms recalculate metrics in real-time as you type, giving instant visual feedback without API cost or delay." />
          <InfoCard icon={<Brain size={18} />} color="blue" title="Magic Import Synchronicity"
            desc="Leverages structure models generated during AI imports to prioritize deep extraction analyses and structural evaluations." />
        </div>

        <SectionTitle>How the Audit Engine Works</SectionTitle>
        <p className="text-slate-600 dark:text-slate-300 text-[14px] leading-relaxed mb-6">
          The engine operates using a fallback architecture. When you upload a resume via <strong>Magic Import</strong>, it receives structural scores directly from the server. As you manually edit or create a resume from scratch, the client-side engine executes local validation functions in real-time to compute scores on-the-fly.
        </p>

        {/* --- Visual Diagrams Showcase --- */}
        <SectionTitle>Technical Diagrams & Data Workflows</SectionTitle>
        <div className="space-y-12 my-8">
          {/* Architecture */}
          <div className="bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-3xl p-6">
            <h4 className="font-black text-sm text-slate-900 dark:text-white mb-2">1. Technical System Architecture</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              Demonstrates the flow from inputs (Magic Import or Manual Editor) through the Redux store, and shows how the merge selector chooses between parsingAnalysis and live computed scores.
            </p>
            <pre className="font-mono text-[10px] md:text-xs bg-slate-950 border border-slate-200 dark:border-white/5 p-5 rounded-2xl overflow-x-auto leading-relaxed text-emerald-400">
              {`  ┌──────────────────────────────────────────────────────────┐
  │                        INPUTS                            │
  │  ┌──────────────────────────┐  ┌──────────────────────┐  │
  │  │ Magic Import (File Upload)│  │ Manual Editor Build  │  │
  │  └─────────────┬────────────┘  └──────────┬───────────┘  │
  └────────────────┼──────────────────────────┼──────────────┘
                   ▼                          ▼
  ┌──────────────────────────────────────────────────────────┐
  │                      REDUX STORE                         │
  │       [ parsingAnalysis ]         [ currentResume ]      │
  └────────────────┬──────────────────────────┬──────────────┘
                   │                          │
                   ▼                          ▼
  ┌──────────────────────────────────────────────────────────┐
  │                      FALLBACK MERGER                     │
  │  Is parsingAnalysis present?                             │
  │  ├─▶ YES: Use parsed server scores                      │
  │  └─▶ NO:  Run live client Heuristic Engine               │
  └────────────────────────────┬─────────────────────────────┘
                               ▼
  ┌──────────────────────────────────────────────────────────┐
  │                   RESUME ANALYZER VIEW                   │
  │ [ Completeness: 40% ] [ Quantification: 35% ] [ Impact: 25% ] │
  └──────────────────────────────────────────────────────────┘`}
            </pre>
          </div>

          {/* DFD */}
          <div className="bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-3xl p-6">
            <h4 className="font-black text-sm text-slate-900 dark:text-white mb-2">2. Data Flow Diagram (DFD Level 1)</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              Traces how data moves from user inputs, through the parser service, to databases/Redux stores, and how final scoring metrics are assembled for UI rendering.
            </p>
            <pre className="font-mono text-[10px] md:text-xs bg-slate-950 border border-slate-200 dark:border-white/5 p-5 rounded-2xl overflow-x-auto leading-relaxed text-blue-400">
              {`     ┌────────┐             PDF / DOCX File             ┌─────────────┐
     │  User  │────────────────────────────────────────▶│ P1: Upload  │
     └────▲───┘                                         └──────┬──────┘
          │                                                    │ Raw Text
          │ Visual Dashboard                                   ▼
     ┌────┴──────┐      parsingAnalysis         ┌─────────────────────────────┐
     │ Render UI │◀─────────────────────────────│ P2: Parse & Extract (Gemini)│
     └────▲──────┘                              └──────────────┬──────────────┘
          │                                                    │ Save Resume
          │ finalScores                                        ▼
     ┌────┴────────┐   liveScores    ┌─────────────────┐  Save  ┌──────────────┐
     │ P5: Merger  │◀────────────────│ P4: Live Engine │◀──────▶│ D2: Database │
     └────▲────────┘                 └────────▲────────┘        └──────────────┘
          │                                   │
          └─────────── currentResume ─────────┘`}
            </pre>
          </div>

          {/* Decision Tree */}
          <div className="bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-3xl p-6">
            <h4 className="font-black text-sm text-slate-900 dark:text-white mb-2">3. Decision Tree & Scoring Logic Flow</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              A logical map showcasing how completeness, quantification, and impact are calculated mathematically, leading to overall category verdicts.
            </p>
            <pre className="font-mono text-[10px] md:text-xs bg-slate-950 border border-slate-200 dark:border-white/5 p-5 rounded-2xl overflow-x-auto leading-relaxed text-amber-400">
              {`  User opens Analyzer View
             │
             ▼
   Is parsingAnalysis in Redux?
   ├── YES ──▶ Use AI parser scores (Magic Import)
   └── NO  ──▶ Run live computeScores(currentResume)
                     │
                     ▼
         ┌───────────┴───────────┐
         │ Live Score Algorithms │
         └───────────┬───────────┘
                     ├─▶ Completeness (Weight: 40%) ──▶ Checks 8 structural fields
                     ├─▶ Quantification (Weight: 35%) ─▶ Checks metrics & stats count
                     └─▶ Impact Language (Weight: 25%) ─▶ Matches 26 action verbs
                     │
                     ▼
       Overall Weighted Percentage calculated
                     │
                     ├─▶ Overall >= 70% ──▶ "Good" (Green UI status)
                     ├─├─▶ Overall >= 40% ──▶ "Fair" (Amber UI status)
                     └──▶ Overall < 40% ───▶ "Needs Work" (Red UI status)`}
            </pre>
          </div>
        </div>

        <SectionTitle>Scoring Methodology</SectionTitle>
        <p className="text-slate-600 dark:text-slate-300 text-[14px] leading-relaxed mb-6">
          The audit engine splits evaluations into three metrics:
        </p>

        <div className="space-y-4 mb-8">
          <div className="p-5 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
            <h5 className="font-black text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Completeness Score (40% Weight)
            </h5>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Checks for the presence of 8 crucial resume modules: Full Name, Email, Profile Summary, Phone Number, Work Experience, Education, Skills, and Projects. Lacking any of these triggers warning flags as they are ATS compliance requirements.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
            <h5 className="font-black text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Measurable Results (35% Weight)
            </h5>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Analyzes all bullet points in your work experience to count metrics, stats, percentages, and dollar amounts. Resumes with quantifiable impact (e.g. "Optimized DB speed by 40%") receive significantly higher scores.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
            <h5 className="font-black text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Impact Language (25% Weight)
            </h5>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Cross-references the first word of every bullet point against a library of 26 active action verbs (e.g. "Architected", "Spearheaded", "Refactored"). Replaces weak filler phrases ("Responsible for") with strong, direct verbs.
            </p>
          </div>
        </div>
      </>
    ),

    "structure-constitution": (
      <>
        <DocHeader title="Master Architecture Constitution (STRUCTURE.md)" badge="Architecture & Tech" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro operates under a strict <strong className="text-text-primary">Micro-SaaS Sub-Application Architecture</strong>. The platform is not a monolithic dashboard — it is a Career Operating System hosting autonomous, isolated product modules.
        </p>

        <SectionTitle>The 10 Golden Engineering Laws</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<ShieldCheck size={18} />} color="emerald" title="1. Failure Isolation Guarantee"
            desc="If any sub-application throws a runtime exception, local ErrorBoundaries prevent the parent Career OS shell or sibling applications from crashing." />
          <InfoCard icon={<Layers size={18} />} color="blue" title="2. Independent Micro-SaaS Routing"
            desc="Every sidebar feature owns dedicated sub-routes: Landing (/), Workstation (/scan), Mission Reports (/reports), History (/history), and Guide (/guide)." />
          <InfoCard icon={<Globe size={18} />} color="purple" title="3. Regional Market Adaptation"
            desc="Intelligence algorithms calibrate scoring based on 4 distinct hiring markets: Standard Global, US Remote ($80k+), European Union (GDPR), and MENA / Gulf." />
          <InfoCard icon={<Database size={18} />} color="amber" title="4. Canonical DTO Contract"
            desc="All AI and deterministic parsers must output into a single strongly-typed CanonicalResumeDTO contract before downstream consumption." />
        </div>

        <SectionTitle>Sub-Application Pipeline Flow</SectionTitle>
        <pre className="font-mono text-[10px] md:text-xs bg-slate-950 border border-slate-200 dark:border-white/5 p-5 rounded-2xl overflow-x-auto leading-relaxed text-emerald-400 mb-8">
{`┌────────────────────────────────────────────────────────────┐
│                    CAREER OS SHELL                         │
│   [ Global Auth ]  [ Diamonds Economy ]  [ Sidebar Shell ]  │
└──────────────────────────────┬─────────────────────────────┘
                               │
                ┌──────────────┴──────────────┐
                │ Local Error Boundary Sandbox│
                ▼                             ▼
┌──────────────────────────────┐ ┌───────────────────────────┐
│     ATS INTELLIGENCE SUB-APP │ │   PORTFOLIO ENGINE SUB-APP│
│ ├─ /ats       (Landing Page) │ │ ├─ /p/:slug (Theme Engine)│
│ ├─ /ats/scan  (Workstation)  │ │ ├─ HUD Analytics Dock     │
│ ├─ /ats/reports (Debrief HUD)│ │ └─ Universal Floating Nav │
│ ├─ /ats/history (Timeline)   │ └───────────────────────────┘
│ └─ /ats/guide (Mini-Course)  │
└──────────────────────────────┘`}
        </pre>
      </>
    ),

    "doc-standards": (
      <>
        <DocHeader title="Token-Efficient Technical Architecture & AI Documentation Standards" badge="Engineering Constitution" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro enforces a strict <strong className="text-text-primary">Token-Efficient Technical Documentation Standard</strong> (<code className="text-primary text-xs bg-primary/10 px-2 py-0.5 rounded-lg">.agents/documentation.md</code>). Built specifically for AI-native engineering, this standard minimizes token waste, prevents server load, eliminates hallucination risks, and ensures single-source-of-truth reliability across 100+ modules.
        </p>

        <SectionTitle>0. AI Behavioral Posture & Critical Peer Policy</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<ShieldCheck size={18} />} color="emerald" title="Independent Architectural Audit"
            desc="AI coding agents must critically evaluate every request for security leaks, token inefficiencies, and structural flaws before making code changes." />
          <InfoCard icon={<Shield size={18} />} color="purple" title="Strict Anti-Sycophancy"
            desc="No submissive fillers ('yes sir', 'as you wish', 'apologies'). State technical boundaries, errors, and optimizations directly as peer engineers." />
          <InfoCard icon={<Zap size={18} />} color="amber" title="Zero Token/Image Waste"
            desc="Exclude generative image assets from documentation workflows; utilize ASCII flowcharts and client-rendered Mermaid diagrams exclusively." />
          <InfoCard icon={<Database size={18} />} color="blue" title="SaaS Cost & Rate Controls"
            desc="Actively enforce monetization guards, rate limits, and token budgets across both client and server boundaries." />
        </div>

        <SectionTitle>1. Golden Rule: Zero Token Waste</SectionTitle>
        <ComparisonTable items={[
          { left: "❌ Generating images for diagrams", right: "✅ ASCII art in <pre> tags (Zero tokens, instant diffs)" },
          { left: "❌ Long narrative prose & fillers", right: "✅ Bullet lists, key-value tables, and inverted pyramids" },
          { left: "❌ 'Please', 'I would like', fluff", right: "✅ Direct imperative instructions" },
          { left: "❌ Redundant scattered definitions", right: "✅ Single Source of Truth (SSOT)" },
          { left: "❌ Open-ended conversational advice", right: "✅ Constrained schemas & typed contracts" },
        ]} />

        <SectionTitle>2. Diagram Standard: ASCII-First Architecture</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          All architectural flows and sequence diagrams in CVify Pro are authored in raw ASCII art. This delivers zero server load, zero AI image token consumption, Git diff readability, dark-mode auto-adaptation, and instant copy-paste usability:
        </p>
        <pre className="font-mono text-[10px] md:text-xs bg-slate-950 border border-slate-200 dark:border-white/5 p-5 rounded-2xl overflow-x-auto leading-relaxed text-emerald-400 mb-8">
{`┌─────────────────┐       Token-Efficient Payload       ┌─────────────────┐
│ User / Recruiter│────────────────────────────────────▶│   API Gateway   │
└────────┬────────┘                                     └────────┬────────┘
         ▲                                                       │
         │ Render Hydrated UI                                    ▼
┌────────┴────────┐      Normalized DTO Contract        ┌─────────────────┐
│ Public Profile  │◀────────────────────────────────────│ ViewModel Layer │
└─────────────────┘                                     └─────────────────┘`}
        </pre>

        <SectionTitle>3. Content Structure: Inverted Pyramid</SectionTitle>
        <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl mb-8">
          <pre className="text-[11px] font-mono text-text-secondary leading-relaxed whitespace-pre">{`┌────────────────────────────────────────────────────────────┐
│ 1. ONE-LINE SUMMARY       │ 10 words max — core takeaway   │
├───────────────────────────┼────────────────────────────────┤
│ 2. KEY POINTS             │ 3–5 high-impact bullet items   │
├───────────────────────────┼────────────────────────────────┤
│ 3. TECHNICAL DETAILS      │ Schema tables & code blocks    │
├───────────────────────────┼────────────────────────────────┤
│ 4. EDGE CASES             │ Explicit validation boundaries │
└────────────────────────────────────────────────────────────┘`}</pre>
        </div>

        <SectionTitle>4. Schema-First API & AI Prompt Contracts</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-wider block mb-2">OpenAPI Machine-Readable Schema</span>
            <pre className="font-mono text-[10px] text-slate-600 dark:text-slate-300 overflow-x-auto">{`POST /api/resume-intelligence/job-match?async=true
Cookies: authToken (HttpOnly) + csrf_token
Headers: X-CSRF-Token: <csrf_token>
Body:
  resumeId:        string  required (MongoDB ObjectId)
  jobDescription:  string  required
  marketMode:      string  optional
  experienceLevel: string  optional
Response: 202 { async: true, jobId, pollUrl: "/api/ats/jobs/:jobId" }`}</pre>
          </div>
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
            <span className="text-purple-400 font-bold text-xs uppercase tracking-wider block mb-2">Constraint-Heavy Prompt Template</span>
            <pre className="font-mono text-[10px] text-slate-600 dark:text-slate-300 overflow-x-auto">{`Role: ATS Optimization Expert. Direct, no filler.
Input: resumeText (max 5000 chars), jobDescription (max 2000 chars)
Output: Valid JSON matching strict schema
Rules:
- NEVER explain reasoning outside JSON
- NEVER emit markdown formatting inside JSON
- MAX output budget: 500 tokens`}</pre>
          </div>
        </div>

        <SectionTitle>5. SaaS Resource Budgets & Review Checklist</SectionTitle>
        <ComparisonTable items={[
          { left: "AI Token Budget", right: "10K tokens/day per user → Fallback to heuristic parser if exceeded" },
          { left: "API Rate Budget", right: "100 req/min per IP → Progressive exponential backoff queue" },
          { left: "Storage Budget", right: "1GB per account → Automated document compression and pruning" },
        ]} />

        <div className="p-5 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl mt-6">
          <p className="text-[11px] font-black uppercase tracking-widest text-emerald-400 mb-3">Pre-Ship Documentation Checklist</p>
          <ul className="text-text-secondary text-[13px] space-y-1.5 list-disc ml-5">
            <li>Zero generative image dependencies (ASCII flowcharts only).</li>
            <li>No filler words ("please", "very", "as you can see").</li>
            <li>Inverted pyramid format with 10-word summary headline.</li>
            <li>Language tags on all code blocks with verified syntax.</li>
            <li>Max 3 levels of nesting with strict token limit under 500 tokens per section.</li>
          </ul>
        </div>
      </>
    ),

    "design-system-v2": (
      <>
        <DocHeader title="Dual-Theme & Light Design System v2.0" badge="Design System v2.0" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro utilizes an enterprise SaaS dual-theme design system inspired by <strong className="text-text-primary">Linear, Vercel, Framer, and Stripe</strong>. The system provides two distinct visual personalities: <strong className="text-emerald-400">Daylight Executive</strong> (Light) and <strong className="text-blue-400">Midnight Pro</strong> (Dark), unified by a shared semantic CSS variable cascade.
        </p>

        <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl mb-8">
          <p className="text-[13px] text-emerald-400 font-black uppercase tracking-widest mb-1">Core Light Design Principle</p>
          <p className="text-[13px] text-text-secondary leading-relaxed">
            "CVify Pro in Light Mode should look <strong className="text-text-primary">white first, sage second, mauve third</strong> — clean, calm, and executive. Never pastel, washed out, or childish."
          </p>
        </div>

        <SectionTitle>Dual-Theme Palette Matrix</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="p-5 bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-2xl space-y-3">
            <span className="text-emerald-400 font-black text-sm uppercase tracking-wider block">☀️ Light Mode (:root - Default)</span>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAFBFA] text-slate-800 border border-slate-200">
                <span>Page Background</span>
                <code className="font-bold">#FAFBFA (60% UI)</code>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-white text-slate-800 border border-slate-200">
                <span>Cards & Panels</span>
                <code className="font-bold">#FFFFFF (Surface)</code>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#66907D] text-white">
                <span>Primary CTA (Sage)</span>
                <code className="font-bold">#66907D</code>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#906688] text-white">
                <span>AI Copilot (Mauve)</span>
                <code className="font-bold">#906688</code>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#CCF6E3] text-emerald-900">
                <span>Soft Badge Tint</span>
                <code className="font-bold">#CCF6E3 (Tints only)</code>
              </div>
            </div>
          </div>

          <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
            <span className="text-blue-400 font-black text-sm uppercase tracking-wider block">🌙 Dark Mode (.dark - Midnight Pro)</span>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#09090b] text-slate-200 border border-slate-800">
                <span>Page Background</span>
                <code className="font-bold">#09090b (Midnight)</code>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#18181b] text-slate-200 border border-slate-700">
                <span>Cards & Panels</span>
                <code className="font-bold">#18181b (Surface)</code>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#3b82f6] text-white">
                <span>Primary CTA (Electric)</span>
                <code className="font-bold">#3b82f6</code>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#a855f7] text-white">
                <span>AI Copilot (Purple)</span>
                <code className="font-bold">#a855f7</code>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/30">
                <span>Soft Glass Badge</span>
                <code className="font-bold">rgba(59,130,246,0.1)</code>
              </div>
            </div>
          </div>
        </div>

        <SectionTitle>Strict CTA Button Hierarchy (Non-Negotiable)</SectionTitle>
        <ComparisonTable items={[
          { left: "Primary Action Button", right: "var(--primary) = #66907D (Sage) → Hover: #527965" },
          { left: "Soft State / Badges Only", right: "var(--primary-soft) = #CCF6E3 → NEVER used as button background" },
          { left: "AI Action Button", right: "var(--ai-primary) = #906688 (Mauve) → Hover: #76536F" },
          { left: "Attention / Destructive", right: "var(--attention) = #906666 (Rose) → Soft bg: #F6CCCC" },
        ]} />

        <SectionTitle>Global ATS Score Semantic Tokens</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          ATS score colors are centralized in <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">index.css</code> rather than scattered across individual card components:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 mb-8 text-center text-xs">
          <div className="p-3 rounded-xl bg-[#F6CCCC] text-[#906666] font-bold border border-[#906666]/30">0–39 Critical<br/><span className="text-[10px] font-mono">--ats-critical</span></div>
          <div className="p-3 rounded-xl bg-[#FFF0D8] text-[#A27A45] font-bold border border-[#A27A45]/30">40–59 Needs Work<br/><span className="text-[10px] font-mono">--ats-needs</span></div>
          <div className="p-3 rounded-xl bg-[#E8EFF6] text-[#66809A] font-bold border border-[#66809A]/30">60–74 Fair<br/><span className="text-[10px] font-mono">--ats-fair</span></div>
          <div className="p-3 rounded-xl bg-[#CCF6E3] text-[#66907D] font-bold border border-[#66907D]/30">75–89 Strong<br/><span className="text-[10px] font-mono">--ats-strong</span></div>
          <div className="p-3 rounded-xl bg-[#E2F2E8] text-[#416050] font-bold border border-[#416050]/30">90–100 Excellent<br/><span className="text-[10px] font-mono">--ats-excellent</span></div>
        </div>

        <SectionTitle>Shell Architecture Refactor</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <InfoCard icon={<Layout size={18} />} color="emerald" title="Sidebar & Header Modernization"
            desc="Replaced hardcoded slate-950 dark classes with dynamic CSS variable tokens (var(--surface), var(--border), var(--text-primary)), while preserving active module identity accents." />
          <InfoCard icon={<Palette size={18} />} color="blue" title="ThemeToggle & Inputs"
            desc="ThemeToggle dynamically syncs with ThemeContext and localStorage without DOM flickering. All form inputs utilize theme-aware border rings." />
        </div>
      </>
    ),

    "resume-intelligence-v5": (
      <>
        <DocHeader title="Resume Intelligence Platform v5" badge="Intelligence Hub" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Resume Intelligence Platform v5 is a <strong className="text-text-primary">9-Stage Decoupled Parsing & Healing Pipeline</strong>. The parser is treated strictly as an input module; layout analysis, text re-sequencing, validation, repair, and confidence scoring run as standalone deterministic engines.
        </p>

        <SectionTitle>9-Stage Pipeline Architecture</SectionTitle>
        <pre className="font-mono text-[10px] md:text-xs bg-slate-950 border border-slate-200 dark:border-white/5 p-5 rounded-2xl overflow-x-auto leading-relaxed text-blue-400 mb-8">
{`[Input Document] ──► [Parser Matrix] (Gemini / OCR / DOCX / Deterministic)
                            │
                            ▼
                    [Layout Engine] (DOM, Columns, Tables, Margin Safety)
                            │
                            ▼
                    [Reading Order Engine] (Untangles Multi-Column Text Flow)
                            │
                            ▼
                    [Section Detector] (Fuzzy Heading Classification)
                            │
                            ▼
                    [CanonicalResumeDTO] (Strict Unified Schema Contract)
                            │
                            ▼
                    [Validation Engine] (Flags Missing/Malformed Fields)
                            │
                            ▼
                    [Repair Engine] (Auto-Heals Dates, URLs & Skills via Normalizer)
                            │
                            ▼
                    [Confidence Engine] (0-100% Deterministic Section Certainty)
                            │
                            ▼
                    [Benchmark Suite] (Automated CI/CD Regression Runner)`}
        </pre>

        <SectionTitle>Core Engines Breakdown</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Cpu size={18} />} color="blue" title="1. Layout & Reading Order"
            desc="Detects Single vs Multi-Column text clustering, table grids, and re-sequences blocks top-to-bottom, left-to-right to fix column interleaving." />
          <InfoCard icon={<Target size={18} />} color="emerald" title="2. Section & DTO Mapping"
            desc="Fuzzy regex detector classifies headers and maps raw parser data into CanonicalResumeDTO with contact, experience, education, skills, and projects." />
          <InfoCard icon={<ShieldCheck size={18} />} color="purple" title="3. Validation & Repair Engine"
            desc="Checks email/phone/date syntax, auto-converts dates to ISO (YYYY-MM-DD), infers current jobs, and deduplicates skills via SkillNormalizer." />
          <InfoCard icon={<BarChart3 size={18} />} color="amber" title="4. Confidence Engine & Benchmarks"
            desc="Scores certainty 0-100% per section (Contact 25%, Experience 35%, Education 20%, Skills 20%). Validated via automated regression test suite." />
        </div>

        <SectionTitle>Benchmark Suite Results</SectionTitle>
        <div className="space-y-2 mb-6">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-200 font-semibold">TC-001: Well-Formatted Senior Engineer Resume</span>
            <span className="text-emerald-400 font-bold">100% Confidence (HIGH) · EXCELLENT (77ms)</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-200 font-semibold">TC-002: Incomplete Fresher Resume (Missing Email/Phone)</span>
            <span className="text-amber-400 font-bold">45% Confidence (LOW) · FAIR (0ms)</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-200 font-semibold">TC-003: Skill Alias Normalization (reactjs → React.js, ml → ML)</span>
            <span className="text-emerald-400 font-bold">90% Confidence (HIGH) · EXCELLENT (2ms)</span>
          </div>
        </div>
      </>
    ),

    ats: (
      <>
        <DocHeader title="ATS v2.0 Micro-SaaS Engine" badge="Core Feature" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro's ATS Intelligence System is an autonomous <strong className="text-text-primary">Micro-SaaS Sub-Application</strong> hosted at <code className="text-primary text-xs bg-primary/10 px-2 py-0.5 rounded-lg">/ats</code>. It combines server-side structural/NLP checks with <strong className="text-primary">Gemini 3.5 Flash-Lite (@google/genai)</strong> auditing via an async <code className="text-primary text-xs bg-primary/10 px-2 py-0.5 rounded-lg">202 Accepted</code> job queue.
        </p>

        <SectionTitle>Sub-Application Navigation Matrix</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<Globe size={16} />} color="emerald" title="/ats (Landing Page)" desc="Dual-mode scanner hero, 5-step journey, two-tier system breakdown, and interactive demo." />
          <InfoCard icon={<Zap size={16} />} color="blue" title="/ats/scan (Workstation)" desc="Dual input (Upload PDF/DOCX or select Platform Resume), contextual parameters, and async job polling." />
          <InfoCard icon={<BarChart3 size={16} />} color="purple" title="/ats/reports (Debrief HUD)" desc="Mission Debrief Report with score meters, status badges, keyword gaps, and AI coaching." />
          <InfoCard icon={<TrendingUp size={16} />} color="amber" title="/ats/history & /ats/guide" desc="Career Growth Timeline archive and interactive educational mini-course on ATS mechanics." />
        </div>

        <SectionTitle>Contextual Parameters & Async Execution</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          Scans enqueue an <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">ATSJob</code> background task via Vercel <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">waitUntil()</code> and return <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">202 Accepted</code> immediately; the client polls <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">GET /api/ats/jobs/:jobId</code> every 2s. Diamonds are deducted atomically only after AI analysis succeeds (zero debit on failure).
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-xs">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
            <span className="text-emerald-400 font-bold block">4 Target Market Modes</span>
            <p className="text-slate-600 dark:text-slate-400">Standard Global Tech · US Remote · European Union · MENA &amp; Gulf Enterprise.</p>
          </div>
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
            <span className="text-blue-400 font-bold block">4 Experience Levels</span>
            <p className="text-slate-600 dark:text-slate-400">Entry-Level (0–2 Yrs) · Mid-Level (3–5 Yrs) · Senior (5+ Yrs) · Executive / Director.</p>
          </div>
        </div>

        <SectionTitle>Execution Pipeline Telemetry</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          Server-side stages executed per ATS job:
        </p>
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl font-mono text-xs text-slate-600 dark:text-slate-300 space-y-2 mb-6">
          <div className="text-emerald-400">1. Extracting text from PDF/DOCX buffer or saved Platform Resume...</div>
          <div className="text-emerald-400">2. Scanning standard section headers, dates &amp; contact signals...</div>
          <div className="text-emerald-400">3. Calculating bullet quantification rate (%, $, metrics)...</div>
          <div className="text-emerald-400">4. Extracting JD nouns (Compromise.js) &amp; synonym matching...</div>
          <div className="text-emerald-400">5. Enqueueing ATSJob + running Gemini 3.5 Flash-Lite (@google/genai, medium thinking)...</div>
          <div className="text-emerald-400">6. Enforcing Zod schema validation &amp; hybrid score calibration...</div>
          <div className="text-emerald-400">7. Performing idempotent diamond deduction &amp; persisting report...</div>
        </div>

        <p className="text-slate-600 dark:text-slate-400 text-[13px] italic">
          Scan Cost: <strong className="text-amber-400">50 💎</strong>. Platform Resume scans for the same version &amp; JD within 24 hours receive the 1st re-scan <strong className="text-emerald-400">FREE</strong> and subsequent re-scans at <strong className="text-amber-400">25 💎</strong> (direct PDF/DOCX uploads remain 50 💎 per scan).
        </p>
      </>
    ),

    coach: (
      <>
        <DocHeader title="AI Career Coach & Mission Debrief HUD" badge="Premium Intelligence" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          The AI Career Coach is an <strong className="text-text-primary">Interactive Diagnostic HUD</strong> embedded directly within the ATS Mission Debrief Report (<code className="text-primary text-xs bg-primary/10 px-2 py-0.5 rounded-lg">/ats/reports</code>). It converts raw ATS scan scores into a structured, step-by-step optimization plan.
        </p>

        <SectionTitle>The 6 Core Coaching Modules</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<TrendingUp size={18} />} color="emerald" title="1. Alignment Meter (Potential Score)"
            desc="Compares Current Score vs Potential Score after recommended fixes. Displays achievable score gains (e.g. +24% gain) and strategic advice." />
          <InfoCard icon={<ShieldCheck size={18} />} color="red" title="2. Dealbreaker Reality Check"
            desc="Scans hard requirements from the JD. Classifies gaps into CAN FIX vs HARD NO badges with direct advice before wasting time on applications." />
          <InfoCard icon={<GitBranch size={18} />} color="amber" title="3. Experience Gap Analysis"
            desc="Direct side-by-side comparison of 'JD Requires' vs 'Your Resume Shows' with gap severity ratings and bridging strategies." />
          <InfoCard icon={<Book size={18} />} color="purple" title="4. Section-by-Section Loopholes"
            desc="Drills down into each section (Summary, Experience, Skills) with Issue Identified, Suggested Fix, and Recruiter Reality Check." />
          <InfoCard icon={<Sparkles size={18} />} color="blue" title="5. Quick Wins Checklist"
            desc="Ranked list of highest-impact, lowest-effort actions. Labeled with LOW, MEDIUM, and HIGH effort tags for fast execution." />
          <InfoCard icon={<Zap size={18} />} color="emerald" title="6. AI Bullet Improvements"
            desc="Highlights weak bullets with critique, original text quote, and a fully rewritten, quantified MERN/tech replacement bullet." />
        </div>

        <SectionTitle>Mission Report Status Badges</SectionTitle>
        <div className="space-y-2 mb-6">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-between text-xs">
            <span className="text-emerald-400 font-bold">RECRUITER READY (Score ≥ 85%)</span>
            <span className="text-slate-600 dark:text-slate-300">Resume is highly competitive and ready for Tier-1 ATS submissions.</span>
          </div>
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-between text-xs">
            <span className="text-amber-400 font-bold">COMPETITIVE (Score 70% – 84%)</span>
            <span className="text-slate-600 dark:text-slate-300">Solid foundation, but requires missing keywords and metric quantification.</span>
          </div>
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-between text-xs">
            <span className="text-red-400 font-bold">ACTION REQUIRED (Score &lt; 70%)</span>
            <span className="text-slate-600 dark:text-slate-300">High risk of automated ATS rejection. Implement Quick Wins before applying.</span>
          </div>
        </div>
      </>
    ),

    "cover-letter": (
      <>
        <DocHeader title="AI Cover Letter Generator" badge="Core Feature" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Generate personalized, role-specific cover letters in seconds. The AI performs a "Handshake" between your resume achievements and the company's mission.
        </p>
        <SectionTitle>3 Personality Styles</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <InfoCard icon={<Briefcase size={16} />} color="blue" title="Professional" desc="Formal, corporate tone. Perfect for banking, consulting, and government." />
          <InfoCard icon={<Sparkles size={16} />} color="purple" title="Creative" desc="Bold, engaging tone for startups and design roles. Shows personality." />
          <InfoCard icon={<Zap size={16} />} color="emerald" title="Enthusiastic" desc="High-energy tone where culture fit matters. Great for tech startups." />
        </div>
        <SectionTitle>How It Works</SectionTitle>
        <Steps items={[
          { step: "1", title: "Select Style", desc: "Choose Professional, Creative, or Enthusiastic." },
          { step: "2", title: "Paste JD", desc: "The AI extracts company name, role, and key requirements automatically." },
          { step: "3", title: "Generate", desc: "In 10-15 seconds, your tailored cover letter is ready. Edit, copy, or download. Cost: 30 💎." },
        ]} />
      </>
    ),

    portfolio: (
      <>
        <DocHeader title="Live Portfolio (No-Code Personal Brand)" badge="Core Feature" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Update your dashboard, and the world sees it live — no HTML, no hosting, no code. Every profile at <code className="text-primary text-xs bg-primary/10 px-2 py-0.5 rounded-lg">cvifypro.vercel.app/p/username</code>.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <InfoCard icon={<Layout size={16} />} color="blue" title="Professional Header" desc="Name, headline, bio, profile picture — premium branding with shine-effect logo." />
          <InfoCard icon={<Briefcase size={16} />} color="emerald" title="Work Experience" desc="Timeline-style display with structured responsibilities and achievements." />
          <InfoCard icon={<Award size={16} />} color="purple" title="Skills & Proof Tags" desc="Categorized skills with proficiency bars and auto-generated proof badges." />
          <InfoCard icon={<Eye size={16} />} color="amber" title="Project Showcase" desc="Cyberpunk grid with images, tech stacks, live links, and descriptions." />
          <InfoCard icon={<GitBranch size={16} />} color="emerald" title="GitHub Integration" desc="Live repo count, languages, and contribution stats via authenticated proxy." />
          <InfoCard icon={<Star size={16} />} color="blue" title="Testimonials" desc="Ratings and review quotes from colleagues or clients for social proof." />
          <InfoCard icon={<Target size={16} />} color="red" title="ATS Score Badge" desc="Latest audit score displayed prominently for recruiter trust." />
          <InfoCard icon={<MessageSquare size={16} />} color="purple" title="Contact Actions" desc="One-click WhatsApp, Email, LinkedIn, and Resume Download buttons." />
        </div>
        <SectionTitle>SEO & Discoverability</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed">
          Every profile has dynamic OG tags, Twitter cards, and <strong className="text-text-primary">JSON-LD structured data</strong> for Google Knowledge Graph integration. Sharing on LinkedIn generates a beautiful metadata card with user's headline and image.
        </p>
        <SectionTitle>7 Premium Themes</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed">
          CVify Classic, Midnight Dev, Corporate Gold, Creative Sunset, Slate Minimalist, Emerald Leader, and the brand-new <strong className="text-amber-400">🕌 ORIENTAL LUXE</strong> — each with unique background animations, customizable accent colors, card styles, and interactive particle effects. All themes now support mouse-hover particle interactivity.
        </p>
      </>
    ),

    "shareable-links": (
      <>
        <DocHeader title="Public Shareable Links" badge="Core Feature" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Every resume you create can now be instantly published as a standalone, read-only webpage. Perfect for sharing with recruiters via email, LinkedIn, or WhatsApp.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<Globe size={16} />} color="blue" title="Unique Slugs" desc="Generates a secure, 12-character base64url slug for each shared document." />
          <InfoCard icon={<Eye size={16} />} color="emerald" title="View Tracking" desc="Tracks the exact number of times recruiters have opened your resume link." />
          <InfoCard icon={<ShieldCheck size={16} />} color="purple" title="Access Control" desc="Toggle sharing on or off instantly. Revoke access anytime." />
          <InfoCard icon={<FileText size={16} />} color="amber" title="PDF Download Control" desc="Choose whether visitors are allowed to download the PDF version." />
        </div>
        <SectionTitle>Recruiter Experience (404 Fallback)</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          If you disable sharing after sending a link, recruiters won't see a broken page. They see a professional "This resume is no longer publicly available" screen with a call-to-action to create their own CVify Pro account — acting as a viral marketing loop.
        </p>
      </>
    ),

    "document-identity": (
      <>
        <DocHeader title="Document Identity (Titles)" badge="Core Feature" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Manage multiple tailored resumes easily. Instead of every resume being named after your full name, CVify Pro now utilizes <strong className="text-primary">Document Identity</strong>.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<FileText size={16} />} color="emerald" title="Inline Editing" desc="Click the title in the Builder Header to rename your document instantly." />
          <InfoCard icon={<GitBranch size={16} />} color="blue" title="Smart Cloning" desc="When duplicating a resume, the title automatically appends '(Copy)' to prevent naming collisions." />
          <InfoCard icon={<Database size={16} />} color="purple" title="Future-Proof Architecture" desc="Document Identity acts as the primary anchor for future features like Folders, Search, and Version History." />
        </div>
      </>
    ),

    profile: (
      <>
        <DocHeader title="User Profile & Dashboard" badge="Core Feature" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Your dashboard is the command center. Every change is instantly reflected on your live portfolio. Features HUD Analytics with real-time profile views, contact clicks, and resume downloads.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <InfoCard icon={<FileText size={16} />} color="blue" title="Core Info" desc="Name, headline, professional summary, location, contact details." />
          <InfoCard icon={<Briefcase size={16} />} color="emerald" title="Experience" desc="Multiple positions with structured bullet points. Each bullet individually editable." />
          <InfoCard icon={<Book size={16} />} color="purple" title="Education" desc="Degrees, certifications, institutions with date ranges." />
          <InfoCard icon={<Zap size={16} />} color="amber" title="Skills" desc="Categorized (Technical, Soft, Tools) with percentage-based proficiency sliders." />
          <InfoCard icon={<Eye size={16} />} color="red" title="Projects" desc="Add/edit/delete showcase projects with images, tech stacks, and live/source links." />
          <InfoCard icon={<Star size={16} />} color="blue" title="Clients & Testimonials" desc="Client logos and testimonial quotes with ratings for social proof." />
        </div>
      </>
    ),

    "ai-representative": (
      <>
        <DocHeader title="🤖 AI Representative (Smart Bot)" badge="Core Feature" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Every CVify Pro portfolio features an elite <strong className="text-teal-400">Smart AI Representative</strong>. This is not a generic chatbot — it's a deeply integrated digital twin that holds your entire portfolio in memory, answering recruiter questions instantly with 0ms latency.
        </p>

        <SectionTitle>Deep Client-Side NLP Engine</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          The bot runs a powerful <strong>Zero-Latency NLP scanner</strong> directly in the browser. It tokenizes user input, ignores stop words, and actively scans your local data (Skills, Projects, Experience, Contact, Location) to return instant factual answers without making API calls.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<Zap size={16} />} color="emerald" title="0ms Local Hydration" desc="Queries like 'Does he know React?' are answered instantly by scanning the skills array locally." />
          <InfoCard icon={<Brain size={16} />} color="purple" title="Agentic Cloud Fallback" desc="For abstract or complex conversational queries, the bot seamlessly falls back to the Groq API LLM." />
          <InfoCard icon={<MessageSquare size={16} />} color="blue" title="Strict Formatting" desc="The bot is programmed to avoid filler text ('Sure! Here you go...'), outputting clean markdown bullet points only." />
          <InfoCard icon={<Star size={16} />} color="amber" title="Persistent Actions" desc="Sticky matrix of quick-action buttons (Show Experience, View Projects, Explore Skills) remains accessible above the chat input." />
        </div>

        <SectionTitle>Global Rate Limits & Smart Auto-Pay</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          To protect portfolio owners from malicious traffic spikes while maintaining a seamless visitor experience, the AI features a robust <strong>Global Daily Limit Architecture</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<Shield size={16} />} color="rose" title="Global 24H Window" desc="Limits are calculated across all visitors combined for a 24-hour window, rather than per individual visitor, preventing mass automated drains." />
          <InfoCard icon={<Gem size={16} />} color="emerald" title="Smart Tiered Auto-Pay" desc="After the initial free limit (default 5), a 2-query grace period is offered. Then, the system dynamically upgrades via Diamond tiers (15💎 for 5 queries, 20💎 for 10, etc.) up to a maximum hard cap." />
          <InfoCard icon={<AlertCircle size={16} />} color="amber" title="Fake System Fault" desc="When limits are fully exhausted, the AI gracefully fails by claiming a 'Server Interruption', hiding the rate limit from visitors and presenting the candidate's direct contact list." />
          <InfoCard icon={<Settings2 size={16} />} color="purple" title="Builder Dashboard Control" desc="Portfolio owners can toggle Smart Auto-Pay, fixed legacy packages, or completely block AI chat directly from the new AI Settings dashboard." />
        </div>

        <SectionTitle>Elite UI & Personalization</SectionTitle>
        <div className="p-5 bg-teal-500/5 border border-teal-500/20 rounded-2xl mb-6">
          <div className="space-y-3">
            <div className="flex items-start gap-3 text-[13px]">
              <span className="font-black text-teal-400 w-28 flex-shrink-0">Dynamic Avatar</span>
              <span className="text-text-secondary">The Floating Action Button (FAB) uses the candidate's actual profile picture with a pulsing neon ring to signify an "Online" presence.</span>
            </div>
            <div className="flex items-start gap-3 text-[13px]">
              <span className="font-black text-teal-400 w-28 flex-shrink-0">Cyberpunk Fallback</span>
              <span className="text-text-secondary">If no photo is available, it gracefully defaults to a futuristic glowing robot icon using sleek drop-shadows.</span>
            </div>
          </div>
        </div>
      </>
    ),

    engine: (
      <>
        <DocHeader title="The 3-Layer ATS Intelligence Engine" badge="Technical" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Built on a layered evaluation strategy combining deterministic server checks, NLP keyword matching, and structured <strong className="text-emerald-400">Gemini 3.5 Flash-Lite (@google/genai)</strong> auditing validated with Zod schemas.
        </p>
        <div className="space-y-4">
          <div className="p-5 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
            <h4 className="font-black text-blue-400 text-sm mb-2">Layer 1: Structural Parsing (Regex)</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed">Server-side regex scans for expected section headers, standard Month YYYY dates, and email/phone contact patterns.</p>
          </div>
          <div className="p-5 bg-purple-500/5 border border-purple-500/10 rounded-2xl">
            <h4 className="font-black text-purple-400 text-sm mb-2">Layer 2: NLP Keyword &amp; Quantification Engine (Compromise.js)</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed">Extracts nouns from the JD, checks synonym variations via <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">synonyms.json</code>, and calculates bullet quantification density.</p>
          </div>
          <div className="p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
            <h4 className="font-black text-emerald-400 text-sm mb-2">Layer 3: Generative AI Deep Audit (Gemini 3.5 Flash-Lite)</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed">Executes via <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">@google/genai</code> (`thinkingLevel: medium`) to generate quote-grounded bullet critiques, career coaching hints, and Zod-enforced JSON scores.</p>
          </div>
        </div>
        <SectionTitle>Hybrid Score Calibration &amp; Platform Weighting</SectionTitle>
        <div className="p-5 bg-primary/5 border border-primary/10 rounded-2xl space-y-2">
          <p className="text-text-secondary text-[13px] leading-relaxed">
            <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">Sub-Score Calibration = AI Sub-Score × 0.6 + Server NLP Sub-Score × 0.4</code> (applied to Formatting, Keywords, and Quantification).
          </p>
          <p className="text-text-secondary text-[13px] leading-relaxed">
            For saved Platform Resumes, final score applies: <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">0.20 Formatting + 0.35 Keywords + 0.25 Quantification + 0.20 Impact − (10 × dealbreakers)</code>. This anchors scores to deterministic metrics alongside contextual AI review.
          </p>
        </div>
        <SectionTitle>AI Prompt Experience Weights</SectionTitle>
        <ComparisonTable items={[
          { left: "Entry-Level", right: "Keywords 35% | Formatting 30% | Quantification 10% | Impact 10% | X-Factor 15%" },
          { left: "Junior", right: "Keywords 30% | Formatting 25% | Quantification 15% | Impact 15% | X-Factor 15%" },
          { left: "Mid-Level", right: "Keywords 25% | Formatting 20% | Quantification 25% | Impact 20% | X-Factor 10%" },
          { left: "Senior", right: "Keywords 20% | Formatting 15% | Quantification 30% | Impact 30% | X-Factor 5%" },
        ]} />
      </>
    ),

    themes: (
      <>
        <DocHeader title="All 13 Portfolio Themes" badge="Visual Design" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Every CVify Pro portfolio comes with <strong className="text-text-primary">13 handcrafted, premium themes</strong> — each a complete visual identity with its own typography, color palette, card style, background animation, and interactive particle effects. All themes are powered by the new <strong className="text-primary">Theme Engine v4.0</strong> — a pluggable, 5-layer architecture that auto-discovers themes at build time. All themes share the same <strong className="text-text-primary">Universal Floating Navbar</strong> for consistent navigation.
        </p>
        <div className="p-4 bg-primary/5 border border-primary/20 rounded-2xl mb-8 flex items-start gap-3">
          <Palette size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <p className="text-[13px] text-text-secondary leading-relaxed"><strong className="text-primary">Theme Engine v4.0:</strong> Themes are lazy-loaded chunks, auto-registered via <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">import.meta.glob</code>, and sandbox-validated at build time. To add a new theme, run <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">npm run create-theme &lt;name&gt;</code>. No manual imports or PublicProfile.jsx edits needed. See the <button onClick={() => setActiveSection("theme-engine")} className="text-primary underline font-bold">Theme Engine v4.0</button> section for full architecture details.</p>
        </div>

        <div className="space-y-4 mb-8">
          {[
            { icon: "🌐", name: "CVify Classic", accent: "text-blue-400", border: "border-blue-500/20", bg: "bg-blue-500/5", desc: "The original CVify signature look. Clean dark navy background with blue accent tones. Best for developers, engineers, and tech professionals who want a polished, trustworthy look.", tags: ["Dark Mode", "Blue Accent", "Professional"] },
            { icon: "🌙", name: "Midnight Dev", accent: "text-violet-400", border: "border-violet-500/20", bg: "bg-violet-500/5", desc: "Built for coders. Deep midnight purple background with interactive particle field that reacts to your mouse cursor in repulse mode. Animated geometric grid overlay for an immersive feel.", tags: ["Dark Mode", "Particles FX", "Mouse Reactive", "Developers"] },
            { icon: "💼", name: "Corporate Gold", accent: "text-yellow-400", border: "border-yellow-500/20", bg: "bg-yellow-500/5", desc: "Authority and prestige. Dark charcoal base with warm gold accents. Diagonal stripe overlay and classic typography. Perfect for executives, finance professionals, and senior management roles.", tags: ["Dark Mode", "Gold Accent", "Executive"] },
            { icon: "🌅", name: "Creative Sunset", accent: "text-orange-400", border: "border-orange-500/20", bg: "bg-orange-500/5", desc: "Vibrant gradient energy. Warm orange-to-pink sunset tones with animated bokeh blobs in the background. Ideal for designers, artists, content creators, and startup founders.", tags: ["Dark Mode", "Gradient Blobs", "Creative"] },
            { icon: "📋", name: "Slate Minimalist", accent: "text-slate-600 dark:text-slate-300", border: "border-slate-500/20", bg: "bg-slate-500/5", desc: "Precision in simplicity. Light gray background with barely-there noise texture. Ultra-clean typography with maximum readability. Best suited for consultants, academics, and corporate professionals.", tags: ["Light Mode", "Minimal", "Clean"] },
            { icon: "🌿", name: "Emerald Leader", accent: "text-emerald-400", border: "border-emerald-500/20", bg: "bg-emerald-500/5", desc: "Natural authority. Deep forest green palette exuding calm confidence and leadership. Great for sustainability professionals, project managers, and team leads.", tags: ["Dark Mode", "Green Accent", "Leadership"] },
            { icon: "🕌", name: "ORIENTAL LUXE", accent: "text-amber-400", border: "border-amber-500/20", bg: "bg-amber-500/5", desc: "Ultra-exotic and luxurious. Ultra-dark near-black background (#090909) with warm gold (#b58953) accents. Geometric SVG mandala patterns float behind the profile using the Outfit font. Exudes luxury, sophistication, and cultural richness.", tags: ["Dark Mode", "Gold Luxury", "Geometric FX"] },
            { icon: "✨", name: "AURA DARK", accent: "text-purple-400", border: "border-purple-500/20", bg: "bg-purple-500/5", desc: "Pure darkness meets cosmic elegance. Absolute black background (#000000) with deep purple accents (#B677EF). Uses the modern Syne font for a cutting-edge aesthetic. Perfect for tech innovators, startup founders, and creators pushing boundaries.", tags: ["Dark Mode", "Purple Accent", "Minimal"] },
            { icon: "💻", name: "TERMINAL DARK", accent: "text-violet-400", border: "border-violet-500/20", bg: "bg-violet-500/5", desc: "The 3D Developer Portfolio aesthetic reborn inside CVify Pro. Deep midnight blue background (#050816), sleek neon purple (#915eff) accents, a glowing profile avatar in the hero, timeline experience cards, and project cards with hashtag tech stacks. Perfect for developers who want a serious, high-impact first impression.", tags: ["Dark Mode", "Purple Neon", "Developer"] },
            { icon: "🟢", name: "CYBER NEON", accent: "text-emerald-400", border: "border-emerald-500/20", bg: "bg-emerald-500/5", desc: "Cutting-edge hacker aesthetic inspired by the Catppuccin design language. Near-black background (#080808) with electric neon green (#00ffcc) accents. Uses the Orbitron monospace font with glow effects on all interactive elements. Full GitHub stats integration and a sleek scrolling experience.", tags: ["Dark Mode", "Neon Green", "Hacker", "NEW!"] },
            { icon: "🖋️", name: "MONOGRAPH", accent: "text-slate-600 dark:text-slate-300", border: "border-slate-200 dark:border-white/20", bg: "bg-white/5", desc: "CVify Pro's premier editorial theme. Stark black headers against an off-white reading canvas with brutalist borders and IBM Plex Sans typography. Designed for authors, journalists, researchers, and professionals who demand a high-contrast, typographic-first presentation that reads like a premium magazine.", tags: ["Light Mode", "High Contrast", "Editorial", "NEW!"] },
            { icon: "🌑", name: "NOIR", accent: "text-orange-500", border: "border-orange-500/20", bg: "bg-orange-500/5", desc: "Flagship premium minimalist dark theme. Absolute black background, Satoshi typography, custom motion system, and subtle orange accents.", tags: ["Dark Mode", "Minimal", "Premium", "Flagship"] },
            { icon: "🏆", name: "APEX", accent: "text-teal-400", border: "border-teal-500/20", bg: "bg-teal-500/5", desc: "Clean, modern, minimal, and recruiter-focused dark aesthetic. Uses Outfit typography, electric teal highlights, and a structured, low-friction professional layout optimized for enterprise recruiters.", tags: ["Dark Mode", "Teal Accent", "Recruiter", "NEW!"] },
          ].map((theme, i) => (
            <div key={i} className={`p-5 rounded-2xl border ${theme.border} ${theme.bg}`}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{theme.icon}</span>
                  <h4 className={`font-black text-sm ${theme.accent}`}>{theme.name}</h4>
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end">
                  {theme.tags.map((tag, j) => (
                    <span key={j} className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${theme.border} ${theme.accent} opacity-80`}>{tag}</span>
                  ))}
                </div>
              </div>
              <p className="text-text-secondary text-[13px] leading-relaxed">{theme.desc}</p>
            </div>
          ))}
        </div>

        <SectionTitle>How to Switch Themes</SectionTitle>
        <Steps items={[
          { step: "1", title: "Open Your Portfolio", desc: "Go to your Public Profile page (cvifypro.vercel.app/p/username)." },
          { step: "2", title: "Click Theme Editor", desc: "Tap the palette button (🎨) in the bottom-right corner — available in both light and dark mode." },
          { step: "3", title: "Select & Apply", desc: "Click any theme card to instantly preview it live on your profile. Your selection is saved automatically." },
        ]} />
      </>
    ),

    "resume-templates": (
      <>
        <DocHeader title="12 Resume PDF Templates" badge="Core Feature" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Beyond the live digital portfolio, CVify Pro provides a world-class PDF generation engine. You can now choose from 12 distinct, ATS-optimized layout templates directly inside the Resume Builder.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Layout size={18} />} color="blue" title="Real-Time Layout Switcher"
            desc="The 'Designer' tab provides a visual grid of all 12 templates. Clicking any template instantly reformats your entire resume layout without losing any content." />
          <InfoCard icon={<FileText size={18} />} color="purple" title="Intelligent Hydration"
            desc="When generating the PDF or viewing a Public Link, the exact template layout you selected is perfectly preserved and applied to the render engine." />
          <InfoCard icon={<Eye size={18} />} color="emerald" title="WYSIWYG Preview"
            desc="What You See Is What You Get. The live preview in the builder shows exactly how the layout will respond to your content structure." />
        </div>
      </>
    ),

    monograph: (
      <>
        <DocHeader title="🖋️ MONOGRAPH Theme" badge="Premium Theme" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          <strong className="text-slate-900 dark:text-white">MONOGRAPH</strong> is CVify Pro's premier editorial theme — designed for authors, journalists, researchers, and professionals who demand a high-contrast, typographic-first presentation that reads like a premium magazine.
        </p>

        <SectionTitle>Visual Identity</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Palette size={18} />} color="slate" title="Editorial Contrast"
            desc="Stark black headers (#000000) against an off-white reading canvas (#FAFAF9) provide maximum readability and a sophisticated print-like aesthetic." />
          <InfoCard icon={<FileText size={18} />} color="slate" title="IBM Plex Sans Typography"
            desc="A highly legible, neo-grotesque typeface that brings a modern yet intellectual feel to every section of your portfolio." />
          <InfoCard icon={<Layout size={18} />} color="slate" title="Brutalist Borders"
            desc="Sharp, high-contrast borders and dividers separate content blocks, mimicking editorial grids found in high-end publications." />
          <InfoCard icon={<Zap size={18} />} color="slate" title="Monochromatic Elegance"
            desc="Zero flashy colors. Focuses entirely on content hierarchy, whitespace, and stark contrast to make your professional achievements the sole focus." />
        </div>

        <SectionTitle>What Makes It Different</SectionTitle>
        <div className="p-5 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/20 rounded-2xl mb-6">
          <div className="space-y-3">
            {[
              { label: "Background", val: "Two-tone: Solid black header, warm off-white body (#FAFAF9)" },
              { label: "Color Mode", val: "High-contrast Light Mode" },
              { label: "Accent Color", val: "Absolute Black (#000000)" },
              { label: "Card Style", val: "Editorial — sharp borders, bold titles, structured grids" },
              { label: "Font", val: "IBM Plex Sans — intellectual and highly readable" },
              { label: "Icon", val: "🖋️ Fountain Pen — representing authorship and editorial quality" },
            ].map((row, i) => (
              <div key={i} className="flex items-start gap-3 text-[13px]">
                <span className="font-black text-slate-900 dark:text-white w-28 flex-shrink-0">{row.label}</span>
                <span className="text-text-secondary">{row.val}</span>
              </div>
            ))}
          </div>
        </div>

        <SectionTitle>Best For</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {["Writers & Authors", "Journalists", "Researchers", "Academics", "Legal Professionals", "Editorial Designers"].map((role, i) => (
            <div key={i} className="p-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/15 rounded-xl text-center">
              <p className="text-slate-900 dark:text-white font-black text-xs">{role}</p>
            </div>
          ))}
        </div>
      </>
    ),

    noir: (
      <>
        <DocHeader title="🌑 NOIR Theme" badge="Flagship Theme" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          <strong className="text-slate-900 dark:text-white">NOIR</strong> is CVify Pro's flagship premium dark theme. Inspired by modern minimalist developer portfolios and contemporary product design systems, it prioritizes whitespace, typography, and a calm, confident presentation.
        </p>

        <SectionTitle>Visual Identity & Philosophy</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Palette size={18} />} color="orange" title="Absolute Minimal"
            desc="Deep black background (#060606) with off-white text and subtle near-invisible gradient overlays to maintain a calm hero area." />
          <InfoCard icon={<FileText size={18} />} color="orange" title="Typography First"
            desc="Utilizes Satoshi for main text and headings, paired with GeistMono for labels, numbers, and code elements." />
          <InfoCard icon={<Layout size={18} />} color="orange" title="Structured Grid"
            desc="Strict 12-column desktop, 8-column tablet, and 1-column mobile layout system with consistent Y-axis spacing (96px, 80px, 64px)." />
          <InfoCard icon={<Zap size={18} />} color="orange" title="Custom Motion System"
            desc="Carefully designed motion with specific duration (300ms, 450ms, 700ms) and easeOut easing. Features a subtle desktop-only custom cursor." />
        </div>

        <SectionTitle>What Makes It Different</SectionTitle>
        <div className="p-5 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/20 rounded-2xl mb-6">
          <div className="space-y-3">
            {[
              { label: "Background", val: "Deep Black (#060606) with 10% visible aurora" },
              { label: "Color Mode", val: "Minimalist Dark Mode" },
              { label: "Accent Color", val: "Vivid Orange/Red (#FF2E0C)" },
              { label: "Card Style", val: "Minimal — relying on border-y and border-slate-200 dark:border-white/5" },
              { label: "Font", val: "Satoshi + GeistMono" },
              { label: "Icon", val: "🌑 New Moon — representing the calm, deep dark aesthetic" },
              { label: "Interactivity", val: "Desktop custom pointer, scroll-based image scaling (1 to 1.08x)" },
            ].map((row, i) => (
              <div key={i} className="flex items-start gap-3 text-[13px]">
                <span className="font-black text-slate-900 dark:text-white w-28 flex-shrink-0">{row.label}</span>
                <span className="text-text-secondary">{row.val}</span>
              </div>
            ))}
          </div>
        </div>
      </>
    ),

    "aura-dark": (
      <>
        <DocHeader title="✨ AURA DARK Theme" badge="New Theme" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          <strong className="text-purple-400">AURA DARK</strong> is CVify Pro's most minimalist and futuristic portfolio theme — engineered for tech professionals, startup founders, and creatives who want a distraction-free, cosmic aesthetic that lets their work speak.
        </p>

        <SectionTitle>Visual Identity</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Palette size={18} />} color="purple" title="Absolute Black Canvas"
            desc="Pure black background (#000000) creates the ultimate premium minimalism. Requires zero light compensation, perfect for late-night viewing and reduces eye strain." />
          <InfoCard icon={<Sparkles size={18} />} color="purple" title="Cosmic Purple Accents"
            desc="Vibrant purple (#B677EF) is used for all interactive elements, links, and hover states — cosmic, electric, and unforgettable." />
          <InfoCard icon={<Layout size={18} />} color="purple" title="Syne Typeface"
            desc="Modern, geometric sans-serif from Google Fonts. Sharp angles and contemporary design convey innovation, tech expertise, and forward-thinking." />
          <InfoCard icon={<GitBranch size={18} />} color="purple" title="GitHub Insight Panel"
            desc="A dedicated GitHub Intelligence section shows live repository and contribution metrics, making your technical credibility visible on the spot." />
          <InfoCard icon={<Zap size={18} />} color="purple" title="Minimal Card Style"
            desc="Ultra-clean card design with zero decoration. Borderless, shadow-free — every element is intentional and purposeful." />
        </div>

        <SectionTitle>What Makes It Different</SectionTitle>
        <div className="p-5 bg-purple-500/5 border border-purple-500/20 rounded-2xl mb-6">
          <div className="space-y-3">
            {[
              { label: "Background", val: "Absolute black (#000000) — the darkest possible background" },
              { label: "Color Mode", val: "Pure dark mode — zero light components" },
              { label: "Accent Color", val: "Cosmic Purple (#B677EF) — energetic and memorable" },
              { label: "Card Style", val: "Minimal — borderless, shadow-free design" },
              { label: "Font", val: "Syne — modern geometric typeface from Google Fonts" },
              { label: "Icon", val: "✨ Sparkles — representing cosmic energy and innovation" },
            ].map((row, i) => (
              <div key={i} className="flex items-start gap-3 text-[13px]">
                <span className="font-black text-purple-400 w-28 flex-shrink-0">{row.label}</span>
                <span className="text-text-secondary">{row.val}</span>
              </div>
            ))}
          </div>
        </div>

        <SectionTitle>Best For</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {["Tech Innovators", "Startup Founders", "Creative Developers", "Digital Artists", "Future Thinkers", "Minimalist Professionals"].map((role, i) => (
            <div key={i} className="p-3 bg-purple-500/5 border border-purple-500/15 rounded-xl text-center">
              <p className="text-purple-400 font-black text-xs">{role}</p>
            </div>
          ))}
        </div>
      </>
    ),

    "oriental-luxe": (
      <>
        <DocHeader title="🕌 ORIENTAL LUXE Theme" badge="Premium Theme" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          <strong className="text-amber-400">ORIENTAL LUXE</strong> is CVify Pro's most premium and culturally distinctive portfolio theme — handcrafted for professionals who want to stand out with elegance, exclusivity, and a bold visual identity.
        </p>

        <SectionTitle>Visual Identity</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Palette size={18} />} color="amber" title="Ultra-Dark Palette"
            desc="Near-black background (#090909 body, #101010 header) creates a luxurious canvas. Maximum contrast makes every element pop with premium clarity." />
          <InfoCard icon={<Sparkles size={18} />} color="amber" title="Gold Accent System"
            desc="Warm gold (#b58953) is used for all interactive elements, highlights, and hover states — evoking prestige, heritage, and high-end branding." />
          <InfoCard icon={<Layout size={18} />} color="purple" title="Geometric SVG Backgrounds"
            desc="Custom floating mandala-inspired SVG patterns are layered behind the profile content with subtle opacity, creating depth without distraction." />
          <InfoCard icon={<Eye size={18} />} color="blue" title="Outfit Typography"
            desc="Uses the modern 'Outfit' Google Font — geometric, clean, and versatile. Delivers both personality and professionalism in the same typeface." />
        </div>

        <SectionTitle>What Makes It Different</SectionTitle>
        <div className="p-5 bg-amber-500/5 border border-amber-500/20 rounded-2xl mb-6">
          <div className="space-y-3">
            {[
              { label: "Background", val: "Custom geometric SVG mandala patterns (not particles or gradients)" },
              { label: "Color Mode", val: "Extreme dark mode — darker than any other theme" },
              { label: "Accent Color", val: "Warm Antique Gold (#b58953) — unique in the theme library" },
              { label: "Card Style", val: "Glassmorphism — frosted glass effect on all profile cards" },
              { label: "Font", val: "Outfit — modern geometric typeface from Google Fonts" },
              { label: "Icon", val: "🕌 Mosque — representing Eastern cultural luxury and architecture" },
            ].map((row, i) => (
              <div key={i} className="flex items-start gap-3 text-[13px]">
                <span className="font-black text-amber-400 w-28 flex-shrink-0">{row.label}</span>
                <span className="text-text-secondary">{row.val}</span>
              </div>
            ))}
          </div>
        </div>

        <SectionTitle>Best For</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {["Luxury Brand Managers", "Architects & Designers", "Finance & Banking", "Senior Executives", "International Professionals", "Creative Directors"].map((role, i) => (
            <div key={i} className="p-3 bg-amber-500/5 border border-amber-500/15 rounded-xl text-center">
              <p className="text-amber-400 font-black text-xs">{role}</p>
            </div>
          ))}
        </div>
      </>
    ),

    "terminal-dark": (
      <>
        <DocHeader title="💻 TERMINAL DARK Theme" badge="New Theme" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          <strong className="text-violet-400">TERMINAL DARK</strong> is CVify Pro's most developer-centric portfolio theme — an engineering-grade visual identity built for coders who want their portfolio to feel as polished and technical as their code.
        </p>

        <SectionTitle>Visual Identity</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Cpu size={18} />} color="purple" title="Midnight Blue Canvas"
            desc="Deep #050816 background — darker than Midnight Dev, lighter than AURA DARK. Creates the perfect developer aesthetic without being overwhelmingly dark." />
          <InfoCard icon={<Zap size={18} />} color="purple" title="Neon Purple Accents"
            desc="Electric purple (#915eff) powers all interactive elements — buttons, borders, glow effects, timeline dots, and hover states. High-energy and memorable." />
          <InfoCard icon={<Eye size={18} />} color="blue" title="Glowing Profile Avatar"
            desc="The Hero section features the candidate's actual profile picture inside a glowing geometric container with double-rotated border frames and ambient pulse glow." />
          <InfoCard icon={<Briefcase size={18} />} color="emerald" title="Vertical Timeline Experience"
            desc="Work experience is rendered as a vertical left-border timeline with glowing purple dot markers and glassmorphic dark cards — each card hovers with a border highlight." />
          <InfoCard icon={<Layers size={18} />} color="amber" title="Hashtag Tech Stack Projects"
            desc="Project cards display screenshots, descriptions, and colorful hashtag-style tech stack labels (#react, #nodejs) — familiar to any developer browsing GitHub." />
          <InfoCard icon={<Globe size={18} />} color="blue" title="Inter Typography"
            desc="Clean, modern Inter font — the industry standard for developer tools and SaaS products. Ensures maximum readability for technical content." />
        </div>

        <SectionTitle>What Makes It Different</SectionTitle>
        <div className="p-5 bg-violet-500/5 border border-violet-500/20 rounded-2xl mb-6">
          <div className="space-y-3">
            {[
              { label: "Background", val: "Midnight blue (#050816) with card base (#151030) — two-tone depth" },
              { label: "Accent", val: "Electric neon purple (#915eff) with glow shadows" },
              { label: "Hero Design", val: "Vertical line + dot intro text with glowing profile image on the right" },
              { label: "Experience", val: "Left-border vertical timeline with purple neon dot markers" },
              { label: "Projects", val: "Screenshot-first cards with colorful hashtag tech stack labels" },
              { label: "Font", val: "Inter — the standard of modern developer tooling" },
              { label: "Icon", val: "💻 Laptop — representing the developer craft" },
            ].map((row, i) => (
              <div key={i} className="flex items-start gap-3 text-[13px]">
                <span className="font-black text-violet-400 w-28 flex-shrink-0">{row.label}</span>
                <span className="text-text-secondary">{row.val}</span>
              </div>
            ))}
          </div>
        </div>

        <SectionTitle>Best For</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {["Full-Stack Developers", "Software Engineers", "Open Source Contributors", "CS Students", "DevOps Engineers", "Tech Leads"].map((role, i) => (
            <div key={i} className="p-3 bg-violet-500/5 border border-violet-500/15 rounded-xl text-center">
              <p className="text-violet-400 font-black text-xs">{role}</p>
            </div>
          ))}
        </div>
      </>
    ),

    "cyber-neon": (
      <>
        <DocHeader title="🟢 CYBER NEON Theme" badge="New Theme" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          <strong className="text-emerald-400">CYBER NEON</strong> is CVify Pro's most visually intense portfolio theme — a pure hacker aesthetic built for professionals who want an unforgettable, electric first impression. Inspired by the Catppuccin design language and cyberpunk UI trends.
        </p>

        <SectionTitle>Visual Identity</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Cpu size={18} />} color="emerald" title="Near-Black Canvas"
            desc="Ultra-dark #080808 background — almost invisible seams between UI layers. Depth is created through contrast, not light, giving it a hacker terminal feel." />
          <InfoCard icon={<Zap size={18} />} color="emerald" title="Electric Neon Green Accents"
            desc="Vivid #00ffcc (electric cyan-green) powers all interactive elements — glowing links, hover borders, button outlines, and neon underlines on nav items." />
          <InfoCard icon={<Layout size={18} />} color="blue" title="Orbitron Monospace Font"
            desc="The iconic Orbitron font (used in sci-fi interfaces, electric vehicle dashboards) gives every heading an instant techy, futuristic authority." />
          <InfoCard icon={<Globe size={18} />} color="purple" title="GitHub Stats Built-In"
            desc="Full GitHub Intelligence Panel renders live repository count, top languages, and contribution activity — technical credibility baked into the theme." />
          <InfoCard icon={<Eye size={18} />} color="amber" title="Floating Dev Characters FX"
            desc="Animated floating code characters (symbols, brackets, operators) drift across the background — a subtle ambient effect that keeps the page feeling alive." />
        </div>

        <SectionTitle>What Makes It Different</SectionTitle>
        <div className="p-5 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl mb-6">
          <div className="space-y-3">
            {[
              { label: "Background", val: "Near-black (#080808) — darker than TERMINAL DARK, lighter than AURA DARK" },
              { label: "Accent Color", val: "Electric Neon Green (#00ffcc) — unique in the CVify theme library" },
              { label: "Font", val: "Orbitron — futuristic monospace font from Google Fonts" },
              { label: "Card Style", val: "Glassmorphism — subtle frosted glass on dark panels" },
              { label: "Nav Links", val: "Glowing neon underline on hover — SSE-style animation" },
              { label: "Icon", val: "🟢 Green Circle — representing active connectivity and live systems" },
            ].map((row, i) => (
              <div key={i} className="flex items-start gap-3 text-[13px]">
                <span className="font-black text-emerald-400 w-28 flex-shrink-0">{row.label}</span>
                <span className="text-text-secondary">{row.val}</span>
              </div>
            ))}
          </div>
        </div>

        <SectionTitle>Best For</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {["Cybersecurity Experts", "Blockchain Developers", "Ethical Hackers", "Game Developers", "DevOps Engineers", "Tech Creatives"].map((role, i) => (
            <div key={i} className="p-3 bg-emerald-500/5 border border-emerald-500/15 rounded-xl text-center">
              <p className="text-emerald-400 font-black text-xs">{role}</p>
            </div>
          ))}
        </div>
      </>
    ),

    apex: (
      <>
        <DocHeader title="🏆 APEX Theme" badge="Premium Theme" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          <strong className="text-slate-900 dark:text-white">APEX</strong> is CVify Pro's premier recruiter-focused minimal theme. Built to capture hiring interest instantly, it incorporates a deep dark slate canvas, Outfit/Inter typography, and a signature <strong className="text-primary">Interactive Skills Galaxy</strong> with dual planetary orbits.
        </p>

        <SectionTitle>Visual Identity & Design Tokens</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Palette size={18} />} color="emerald" title="Clean Minimal Canvas"
            desc="Deep slate background (#0D0F12) and dark card surfaces (#161920) keep visual noise to an absolute minimum." />
          <InfoCard icon={<Target size={18} />} color="emerald" title="Skills Galaxy Engine"
            desc="Visualizes capabilities as orbiting spheres revolving around dynamic glowing central cores with customizable labels." />
          <InfoCard icon={<Sparkles size={18} />} color="emerald" title="Keplerian Motion & Speeds"
            desc="Planets orbit at dynamic speeds decaying with distance. Alternating directions prevent visual fatigue." />
          <InfoCard icon={<FileText size={18} />} color="emerald" title="Dual Orbits Categories"
            desc="Separates Technical Capabilities (Core Toolkit) and Strategic Leadership Focus areas into two stacked galaxy systems." />
        </div>

        <SectionTitle>Key Features & Tech Specs</SectionTitle>
        <div className="p-5 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/20 rounded-2xl mb-6">
          <div className="space-y-3">
            {[
              { label: "Background", val: "Deep Dark Slate (#0D0F12) with starry ambient parallax particles" },
              { label: "Dual Galaxies", val: "Core Capabilities (Teal Accent Core) & Strategic Focus (Violet/Orange Accent Core)" },
              { label: "Interactive Tilt", val: "Orbit paths and nodes shift subtly with mouse coordinates parallax (8px max)" },
              { label: "Auto-Scaling", val: "Limits rings to 6 nodes. Spawns extra orbit tracks automatically to hold 50+ skills without clutter" },
              { label: "Kepler's speed", val: "Outer orbits rotate slower, inner orbits rotate faster for natural cosmic physics" },
              { label: "Universality", val: "Generic nomenclature (e.g. engagements/context/competency) optimized for any job tier" },
              { label: "Detail Panel", val: "Slide-in right drawer showing competency ratings, stats cards, and focus scopes" }
            ].map((row, i) => (
              <div key={i} className="flex items-start gap-3 text-[13px]">
                <span className="font-black text-slate-900 dark:text-white w-28 flex-shrink-0">{row.label}</span>
                <span className="text-text-secondary">{row.val}</span>
              </div>
            ))}
          </div>
        </div>

        <SectionTitle>Best For</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {["Senior Executives", "Medical & Legal Staff", "Product Managers", "Software Engineers", "Consultants & Directors"].map((role, i) => (
            <div key={i} className="p-3 bg-emerald-500/5 border border-emerald-500/15 rounded-xl text-center">
              <p className="text-emerald-400 font-black text-xs">{role}</p>
            </div>
          ))}
        </div>
      </>
    ),

    "theme-engine": (
      <>
        <DocHeader title="🎨 Theme Engine v4.0" badge="Architecture" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro's portfolio rendering system has been completely re-engineered from a monolithic <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">PublicProfile.jsx</code> into a <strong className="text-primary">pluggable, 5-layer Theme Engine</strong> — designed to scale to 1000+ themes with zero changes to core engine files. Inspired by enterprise SaaS plugin architectures.
        </p>

        <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl mb-8">
          <p className="text-[13px] text-amber-400 font-black uppercase tracking-widest mb-1">Architecture Freeze v1.0</p>
          <p className="text-[13px] text-text-secondary leading-relaxed">The 5-layer pipeline is frozen. New capabilities are added through plugins, manifests, configuration, or additive APIs — never by modifying the engine core.</p>
        </div>

        <SectionTitle>The 5-Layer Pipeline</SectionTitle>
        <div className="space-y-3 mb-8">
          {[
            { layer: "1", name: "PublicProfile.jsx", color: "blue", role: "Entry Point", desc: "A 12-line thin shell. Only mounts ProfileLoader. Never contains theme logic, Redux selectors, or UI." },
            { layer: "2", name: "ProfileLoader.jsx", color: "emerald", role: "Data Layer", desc: "Handles all Redux dispatches, API calls (profile, analytics, GitHub), stable action callbacks, and ViewModel construction. Zero JSX beyond delegating to ProfileEngine." },
            { layer: "3", name: "ProfileEngine.jsx", color: "purple", role: "UI Shell & Overlays", desc: "Applies CSS variables to the DOM, renders universal overlays (Navbar, Resume Modal, HUD Dock, ThemePanel, AI Widget), and provides ThemeContext. Delegates theme rendering to ThemeResolver." },
            { layer: "4", name: "ThemeResolver.jsx", color: "amber", role: "Lazy Loader & Sandbox", desc: "Looks up the theme ID in the registry, verifies engine API compatibility, lazy-loads the theme chunk, and wraps it in an ErrorBoundary to prevent crashes from taking down the engine." },
            { layer: "5", name: "Theme Plugin", color: "red", role: "Visual Layer", desc: "A self-contained JSX component. Receives a standardized ThemeProps contract. FORBIDDEN from importing Redux, making API calls, or accessing browser storage." },
          ].map((item, i) => {
            const colors = { blue: "border-blue-500/20 bg-blue-500/5 text-blue-400", emerald: "border-emerald-500/20 bg-emerald-500/5 text-emerald-400", purple: "border-purple-500/20 bg-purple-500/5 text-purple-400", amber: "border-amber-500/20 bg-amber-500/5 text-amber-400", red: "border-red-500/20 bg-red-500/5 text-red-400" };
            const colorKey = item.color as keyof typeof colors;
            return (
              <div key={i} className={`p-4 rounded-2xl border ${colors[colorKey]}`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black border ${colors[colorKey]}`}>{item.layer}</span>
                  <span className={`font-black text-sm ${colors[colorKey].split(' ')[2]}`}>{item.name}</span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-text-muted border border-slate-200 dark:border-white/10 px-2 py-0.5 rounded-full">{item.role}</span>
                </div>
                <p className="text-text-secondary text-[13px] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <SectionTitle>ViewModel Layer</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          All raw DB data is normalized by <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">profile/viewmodel/index.js</code> before reaching any theme. This means themes are completely decoupled from the database schema — a DB field rename never breaks a theme.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<Database size={16} />} color="blue" title="12 Sub-Modules" desc="hero.js, about.js, experience.js, education.js, skills.js, projects.js, certifications.js, testimonials.js, interests.js, contact.js, github.js, analytics.js — each independently testable." />
          <InfoCard icon={<Shield size={16} />} color="purple" title="Zero Schema Leakage" desc="Themes receive a typed model prop instead of raw user object. DB field renames, schema changes, or data migrations never require touching theme code." />
        </div>

        <SectionTitle>Auto-Discovery Registry</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          The registry uses Vite's <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">import.meta.glob</code> to automatically discover all theme manifests at build time. <strong className="text-text-primary">No manual imports needed.</strong>
        </p>
        <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl mb-8">
          <pre className="text-[11px] font-mono text-text-secondary leading-relaxed whitespace-pre">{`// profile/themes/registry.js
const manifests = import.meta.glob('./*/manifest.js', { eager: true });
// ThemeResolver creates a lazy() loader for each discovered manifest
// → Adding a new theme only requires placing a folder here`}</pre>
        </div>

        <SectionTitle>Shared Component Library</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<Layers size={16} />} color="emerald" title="Primitives" desc="Button (accent-aware), Card (glass/minimal auto-detect), Badge (accent/muted/outline), Section (semantic wrapper), Image (lazy + fallback). All read tokens from ThemeContext." />
          <InfoCard icon={<Layout size={16} />} color="blue" title="Composites" desc="Timeline (experience/education), SkillGrid (handles both skill schemas), StatGrid (analytics), ProjectGallery (responsive grid with tech badges). Drop-in for any theme." />
        </div>

        <SectionTitle>Theme SDK & Validation CLI</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<Zap size={16} />} color="amber" title="npm run create-theme &lt;name&gt;" desc="Scaffolds a complete new theme folder with manifest.js, theme.config.js, tokens.js, sections.js, index.jsx, and README.md in one command." />
          <InfoCard icon={<ShieldCheck size={16} />} color="emerald" title="npm run validate-themes" desc="Runs structural checks (required files), manifest schema validation (id, engine, features, navigation), and forbidden API scans (no Redux, no fetch, no localStorage) across all themes." />
        </div>

        <SectionTitle>Theme Sandbox Rules (Enforced)</SectionTitle>
        <div className="p-5 bg-red-500/5 border border-red-500/20 rounded-2xl mb-6">
          <p className="text-[11px] font-black uppercase tracking-widest text-red-400 mb-3">Forbidden APIs — Violating These Crashes the Engine</p>
          <div className="space-y-2">
            {[
              ["useSelector / useDispatch / useStore", "Themes must never access Redux directly"],
              ["fetch() / axios", "Themes must never make network requests"],
              ["localStorage / sessionStorage", "Themes must never read or write browser storage"],
              ["WebSocket / XMLHttpRequest", "No real-time connections from theme layer"],
              ["import.meta.env", "Themes must never read environment variables"],
            ].map(([api, reason], i) => (
              <div key={i} className="flex items-start gap-3 text-[12px]">
                <code className="text-red-400 bg-red-500/10 px-2 py-0.5 rounded font-mono flex-shrink-0">{api}</code>
                <span className="text-text-secondary">{reason}</span>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-text-muted mt-3 italic">✅ Allowed: setTimeout, setInterval, requestAnimationFrame (for animations, typewriter effects, debouncing)</p>
        </div>

        <SectionTitle>Bug Fixes (v4.0 Launch)</SectionTitle>
        <div className="space-y-3">
          {[
            { tag: "FIX", color: "emerald", title: "Actual Hero Vanish / Reset (React.lazy Cache)", desc: "React.lazy() was previously called inside the render function of ThemeResolver.jsx. This generated a new component reference on every single render, causing React to completely unmount and remount the entire theme DOM tree (including the Hero and TypeAnimation). Resolved by caching React.lazy() references in a static lookup cache outside the component." },
            { tag: "FIX", color: "emerald", title: "Keystroke Re-Render Cascade (Local RHF)", desc: "Typing inside the contact form triggered parent state updates in ProfileLoader.jsx, rebuilding the ViewModel and re-rendering all components on every single keystroke. Fixed by refactoring the Contact components (standard & noir) to use local React Hook Form + Yup, isolating input state updates and bypassing parent-level re-renders completely." },
            { tag: "FIX", color: "blue", title: "ThemeEditor Panel Open/Close Re-Renders", desc: "Toggling the editor panel updated ProfileEngine state and rebuilt the themeProps object. Resolved by wrapping ThemeResolver in React.memo and ensuring all props and actions (e.g., stable useCallback for showResumeModal) maintain exact object identity stability." },
            { tag: "FIX", color: "purple", title: "rgba Color Input Warning Eliminated", desc: "The NOIR preset stored textSecondary as rgba(240, 240, 240, 0.7). Browser's color pickers require static #rrggbb format. Migrated all presets to static hex codes (#b0b0b0)." },
            { tag: "FIX", color: "purple", title: "TypeError: Cannot read properties of undefined (reading 'name')", desc: "Legacy sub-components in Standard and CyberNeon themes expected legacy prop interfaces. Fixed by mapping and forwarding all backward-compatibility props through the themeProps contract." },
          ].map((item, i) => {
            const colors: Record<string, string> = { emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400", blue: "bg-blue-500/10 border-blue-500/20 text-blue-400", purple: "bg-purple-500/10 border-purple-500/20 text-purple-400" };
            return (
              <div key={i} className={`p-4 rounded-2xl border ${colors[item.color] ?? ""}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${colors[item.color] ?? ""}`}>{item.tag}</span>
                  <p className="font-black text-sm text-text-primary">{item.title}</p>
                </div>
                <p className="text-text-secondary text-[13px] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </>
    ),

    particles: (
      <>
        <DocHeader title="Interactive Particles FX" badge="Visual Enhancement" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro portfolio themes now feature <strong className="text-text-primary">live, mouse-reactive particle animations</strong> as ambient background effects. Every particle canvas responds to visitor interaction — making your profile feel alive and truly premium.
        </p>

        <SectionTitle>How It Works</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<MousePointer size={18} />} color="purple" title="Repulse on Hover"
            desc="When visitors move their mouse over the portfolio background, particles scatter away from the cursor in a smooth, organic repulse motion — then drift back to their positions." />
          <InfoCard icon={<Wand2 size={18} />} color="blue" title="Powered by tsParticles"
            desc="Built with the battle-tested tsparticles (loadFull) library. Uses React's Particles component for zero-lag rendering integrated with React lifecycle." />
          <InfoCard icon={<Settings2 size={18} />} color="emerald" title="Theme-Specific Config"
            desc="Each theme has its own particle count, color, size, and speed settings tuned to match the visual mood — subtle for Corporate Gold, vivid for Midnight Dev." />
          <InfoCard icon={<Zap size={18} />} color="amber" title="Pointer-Events Enabled"
            desc="The particle canvas wrapper uses pointer-events: auto so mouse events pass through to the canvas correctly. This was a key fix enabling full interactivity." />
        </div>

        <SectionTitle>Recent Fixes & Updates</SectionTitle>
        <div className="space-y-3 mb-6">
          {[
            { tag: "FIX", color: "emerald", title: "Mouse Hover Now Works", desc: "Changed the ThemeBackgroundFX wrapper from pointer-events: none → pointer-events: auto across all themes, allowing the tsParticles canvas to receive mouse events." },
            { tag: "UPDATE", color: "blue", title: "Switched to loadFull Engine", desc: "Replaced @tsparticles/slim with the full tsparticles package (loadFull). This provides the complete feature set including repulse, grab, and all interaction modes." },
            { tag: "FIX", color: "amber", title: "Theme Editor Visibility", desc: "The Theme Switcher button (🎨) is now visible in all color modes — previously it was invisible in light themes due to a color contrast issue. Fixed with adaptive text/border colors." },
            { tag: "NEW", color: "purple", title: "ORIENTAL LUXE Background FX", desc: "Added custom geometric SVG mandala patterns as background FX for the ORIENTAL LUXE theme, replacing the standard particle system with a unique visual language." },
          ].map((item, i) => {
            const colors: Record<string, string> = { emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400", blue: "bg-blue-500/10 border-blue-500/20 text-blue-400", amber: "bg-amber-500/10 border-amber-500/20 text-amber-400", purple: "bg-purple-500/10 border-purple-500/20 text-purple-400" };
            return (
              <div key={i} className={`p-4 rounded-2xl border ${colors[item.color] ?? ""}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${colors[item.color] ?? ""}`}>{item.tag}</span>
                  <p className="font-black text-sm text-text-primary">{item.title}</p>
                </div>
                <p className="text-text-secondary text-[13px] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <SectionTitle>Particle Settings by Theme</SectionTitle>
        <ComparisonTable items={[
          { left: "CVify Classic", right: "Blue particles, 80 count, 2px size, grab mode on hover" },
          { left: "Midnight Dev", right: "Violet particles, 100 count, 2-4px size, repulse on hover" },
          { left: "Corporate Gold", right: "Gold particles, 60 count, 1.5px size, subtle movement" },
          { left: "Creative Sunset", right: "Orange/pink particles, 80 count, bokeh-style, attract mode" },
          { left: "Emerald Leader", right: "Green particles, 70 count, soft glow, drift animation" },
          { left: "ORIENTAL LUXE", right: "SVG mandala patterns (no particles) — geometric FX" },
        ]} />
      </>
    ),

    bff: (
      <>
        <DocHeader title="BFF v1: High-Performance Architecture" badge="Major Update" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          In April 2026, we successfully transitioned CVify Pro from a fragmented API model to a <strong className="text-text-primary">Backend For Frontend (BFF)</strong> architecture. This is a senior-grade system design that prioritizes user experience above all else.
        </p>

        <SectionTitle>The Problem (Before v1.0)</SectionTitle>
        <div className="p-5 bg-red-500/5 border border-red-500/10 rounded-2xl mb-6">
          <p className="text-text-secondary text-[13px] leading-relaxed italic">
            "Previously, the dashboard had to hit 5 separate APIs (Profile, Resumes, Letters, Stats, Economy) to render a single screen. This caused 'Network Waterfalls', where if one service was slow, the whole UI felt broken or 'jiggly' due to constant layout shifts."
          </p>
        </div>

        <SectionTitle>The Solution (BFF v1.0)</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Zap size={18} />} color="emerald" title="Unified v1 Endpoint"
            desc="One single request (/api/v1/bff/dashboard) now returns a custom-pruned View Model containing everything your screen needs." />
          <InfoCard icon={<Heart size={18} />} color="red" title="Heart vs Makeup Resilience"
            desc="The system distinguishes between 'Heart' services (Resumes/Profile) and 'Makeup' services (Stats). If Stats fail, your dashboard still loads instantly." />
          <InfoCard icon={<Cpu size={18} />} color="blue" title="SWR Strategy"
            desc="Stale-While-Revalidate logic allows the UI to show cached data instantly while refreshing in the background — Zero waiting." />
          <InfoCard icon={<Layers size={18} />} color="purple" title="Section-Aware Caching"
            desc="Advanced caching keys ensure that editing one resume doesn't wipe your entire dashboard cache. Only relevant segments refresh." />
        </div>

        <SectionTitle>Performance Impact</SectionTitle>
        <ComparisonTable items={[
          { left: "Network Requests", right: "Reduced from 5+ to exactly 1" },
          { left: "Payload Size", right: "70% smaller (Data Pruning removed 100+ unused fields)" },
          { left: "Loading State", right: "Shifted from 'Multiple Spinners' to 'Instant-Render'" },
          { left: "Reliability", right: "Service-level isolation prevents platform-wide crashes" },
        ]} />

        <SectionTitle>BFF v2 — Validation Gatekeeper (July 2026)</SectionTitle>
        <div className="p-5 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl mb-6">
          <p className="text-[11px] font-black uppercase tracking-widest text-emerald-400 mb-2">New: Server-Side Skill Integrity Guards</p>
          <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
            The BFF now acts as a strict <strong className="text-text-primary">validation gatekeeper</strong> for technicalSkills data. A new <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">validateTechnicalSkillsBFF()</code> function runs inside both <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">createResume</code> and <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">updateResume</code> controllers — ensuring any raw HTTP PATCH that bypasses the React frontend is still rejected by the API.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <InfoCard icon={<ShieldCheck size={16} />} color="emerald" title="Mutual Exclusion"
              desc="A skill cannot exist in both professional lists (frontend, backend, database, aiDevOps, tools) and learningRoadmap simultaneously. Returns HTTP 400 Conflict." />
            <InfoCard icon={<Database size={16} />} color="blue" title="Dual Format Support"
              desc="Validates both nested object format { technicalSkills: { frontend: [] } } and Mongoose dot-notation { 'technicalSkills.frontend': [] } — no edge case escapes." />
          </div>
          <p className="text-[11px] text-text-muted mt-3 italic">✅ No per-category size limit is enforced — skill lists are intentionally unlimited so users can add every keyword from a job post for maximum ATS coverage.</p>
        </div>
      </>
    ),

    architecture: (
      <>
        <DocHeader title="System Architecture" badge="Technical" />
        <ComparisonTable items={[
          { left: "Runtime", right: "Node.js 20+ (Event-Driven, Non-Blocking I/O)" },
          { left: "Framework", right: "Express.js (REST API & Async Job Orchestration)" },
          { left: "Database", right: "MongoDB Atlas (NoSQL + AuthSession & RateLimitBucket)" },
          { left: "Frontend", right: "React 19 + Vite (HMR) + Redux Toolkit" },
          { left: "Intelligence", right: "Google Gemini 3.5 Flash-Lite (@google/genai) + Groq (openai/gpt-oss-20b)" },
          { left: "Styling", right: "Tailwind CSS 4.0 + Vanilla CSS (Glassmorphism)" },
          { left: "PDF Engine", right: "@react-pdf/renderer + html2canvas-pro + unpdf" },
          { left: "Marketing & Docs", right: "Next.js 15 App Router (Canonical SEO & Documentation Hub)" },
          { left: "Deployment", right: "Vercel Serverless + Edge Delivery" },
        ]} />
        <SectionTitle>Why This Stack?</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <InfoCard icon={<Cpu size={16} />} color="emerald" title="Node.js over Python" desc="I/O-bound app (MongoDB + Gemini calls). Node's event loop handles 4x more concurrent requests than sync Python." />
          <InfoCard icon={<Database size={16} />} color="blue" title="MongoDB over SQL" desc="Resume = nested tree. SQL needs 10+ joins. MongoDB fetches in one query." />
          <InfoCard icon={<Sparkles size={16} />} color="purple" title="Tailwind 4.0" desc="Zero-bloat. Only ships used classes. Enables Glassmorphism + Cyberpunk effects." />
          <InfoCard icon={<Layers size={16} />} color="amber" title="Redux Toolkit" desc="Essential for draft workflows. Connection lost mid-edit? Redux keeps data predictable." />
        </div>
      </>
    ),

    "project-structure": (
      <>
        <DocHeader title="Project Structure" badge="Architecture" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro is organized as a <strong className="text-text-primary">monorepo</strong> separating the Next.js canonical site &amp; documentation hub (<code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">landing-page</code>), the React SPA workspace (<code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">Client</code>), and the Express API (<code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">Server</code>).
        </p>

        {/* Folder Tree */}
        <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl mb-8 overflow-x-auto">
          <pre className="text-[12px] text-text-secondary font-mono leading-relaxed whitespace-pre">{`CVify/
├─ landing-page/                 # Next.js 15 App Router (cvifypro.vercel.app)
│   ├─ src/app/documentation/    # Single-source canonical Documentation hub (SSR + SEO)
│   ├─ src/components/landing/   # Interactive product showcases, Nav & Footer
│   └─ public/llms.txt           # Machine-readable AI documentation index
├─ Client/                       # React 19 SPA (app-cvifypro.vercel.app)
│   ├─ scripts/                  # CLI tools (createTheme.cjs, validateThemes.cjs)
│   ├─ src/
│   │   ├─ constants/urls.js     # Canonical cross-origin Documentation & Marketing URLs
│   │   ├─ routes/AppRoutes.jsx  # SPA routes (/documentation -> ExternalRedirect to Next.js)
│   │   ├─ pages/                # Dashboard, Resume Studio, ATS, Admin Control Plane
│   │   ├─ components/           # AdminMfaGate, ThemePanel, InlineEdit, Navigation
│   │   ├─ profile/              # Theme Engine v4.0 (Loader → Engine → Resolver → Theme)
│   │   └─ api/                  # Axios client (withCredentials + X-CSRF-Token)
├─ Server/                       # Express API & Security Control Plane
│   ├─ controllers/              # auth, mfa, ats, resume, resumeIntelligence, admin
│   ├─ models/                   # User, AuthSession, RateLimitBucket, SecurityEvent, ATSJob
│   ├─ routes/                   # REST + /api/v1/bff + fail-closed /api/cron + /api/index-now
│   ├─ middlewares/              # helmet, csrfProtection, mfa.middleware, mongoRateLimiter
│   ├─ services/                 # ai (@google/genai + Groq), atsJob, securityMonitor
│   └─ server.js                 # Entry point, CORS, CSRF & BFF mounts`}</pre>
        </div>

        <SectionTitle>Key Directories Explained</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          <InfoCard icon={<Globe size={16} />} color="emerald" title="landing-page/src/app/documentation/" desc="Single canonical documentation source for all CVify Pro products — SSR rendered with structured SEO metadata and shared across every React app link." />
          <InfoCard icon={<Layout size={16} />} color="blue" title="Client/src/constants/ & routes/" desc="Client/src/constants/urls.js centralizes DOCUMENTATION_URL; AppRoutes redirects /documentation and /documentation/* directly to cvifypro.vercel.app/documentation." />
          <InfoCard icon={<Cpu size={16} />} color="purple" title="Client/src/themes/" desc="8 modular theme folders (JSX components). Each is lazy-loaded by ThemeResolver via import.meta.glob auto-discovery. Adding a theme = one folder." />
          <InfoCard icon={<Palette size={16} />} color="blue" title="Client/src/profile/engine/" desc="The 5-layer Theme Engine pipeline: ProfileLoader (data) → ProfileEngine (overlays) → ThemeResolver (lazy-load) → Theme Plugin. Engine never imports themes directly." />
          <InfoCard icon={<Layers size={16} />} color="emerald" title="Client/src/profile/themes/" desc="Registry & per-theme manifests. registry.js uses import.meta.glob to auto-discover all manifests. Each theme has manifest.js, theme.config.js, and index.jsx (re-export adapter)." />
          <InfoCard icon={<Database size={16} />} color="purple" title="Client/src/profile/viewmodel/" desc="Normalizes raw DB data into a safe, typed ViewModel. Themes access data via model prop instead of raw user object — zero DB schema leakage into themes." />
          <InfoCard icon={<Zap size={16} />} color="amber" title="Client/scripts/" desc="Two CLI tools: createTheme.cjs scaffolds a new theme boilerplate (npm run create-theme aurora), and validateThemes.cjs checks structure & blocks forbidden APIs." />
          <InfoCard icon={<Shield size={16} />} color="emerald" title="Server/middlewares/" desc="Helmet (security headers), express-rate-limit (abuse prevention), auth guard (JWT verification), and centralised errorHandler.js." />
          <InfoCard icon={<Globe size={16} />} color="blue" title="vercel.json" desc="Rewrites rule: all /* routes map to the Vite build output so React Router handles client-side navigation without 404s on refresh." />
        </div>
      </>
    ),

    "ai-gateway": (
      <>
        <DocHeader title="Enterprise AI Gateway" badge="Architecture" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          The CVify Pro AI backend has officially transitioned from a monolithic controller prototype to a highly resilient, <strong className="text-primary">Enterprise-Grade AI Gateway</strong>. It handles traffic routing, cost optimization, and safe fallback mechanisms gracefully, ensuring 100% uptime for users.
        </p>

        <SectionTitle>Why We Built It</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          <InfoCard icon={<Zap size={16} />} color="amber" title="Cost & Latency Optimization" desc="Why call an LLM when the answer is already in the database? The Gateway bypasses AI entirely for factual matches, saving $0.003 per query and returning results in 0ms." />
          <InfoCard icon={<ShieldCheck size={16} />} color="emerald" title="Reliability & Graceful Degradation" desc="LLM APIs (like Groq or Gemini) can go down. The gateway provides automatic circuit breaking — seamlessly falling back to secondary providers before the user even notices a delay." />
        </div>

        <SectionTitle>Core Components (Platform Engineering)</SectionTitle>
        <div className="space-y-4 mb-6">
          <div className="p-5 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
            <h4 className="font-black text-blue-400 text-sm mb-2">1. The Decision Engine & fuse.js</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed mb-3">Before touching the LLM, the <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">DecisionEngine.js</code> intercepts the request. It uses a fast regex filter followed by <strong className="text-text-primary">fuse.js (fuzzy matching)</strong> to scan the user's local projects, skills, and experience.</p>
            <ul className="text-text-secondary text-[13px] space-y-2 ml-4 list-disc marker:text-blue-500">
              <li>If Confidence <strong className="text-emerald-400">&gt;= 85%</strong>: AI is bypassed. Static response is returned instantly.</li>
              <li>If Confidence <strong className="text-amber-400">&gt;= 40%</strong>: The factual match is injected into the prompt as Absolute Ground Truth.</li>
            </ul>
          </div>
          <div className="p-5 bg-purple-500/5 border border-purple-500/10 rounded-2xl">
            <h4 className="font-black text-purple-400 text-sm mb-2">2. Circuit Breaker & Provider Selector</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed">The <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">CircuitBreaker.js</code> tracks API health. If Groq fails 3 times, the breaker trips to <strong>OPEN</strong> state. The <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">ProviderSelector.js</code> then automatically routes all subsequent traffic to Gemini for 30 seconds (Cool-down period) before entering a <strong>HALF-OPEN</strong> state to test Groq again.</p>
          </div>
          <div className="p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
            <h4 className="font-black text-emerald-400 text-sm mb-2">3. Response Validator (Streaming Interceptor)</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed">The <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">ResponseValidator.js</code> intercepts the AsyncIterable stream from the LLM <em>before</em> it hits the frontend. It cleans up malformed Markdown on the fly (e.g. converting <code>-Item</code> to <code>- Item</code>) and detects/logs hallucinated unverified URLs.</p>
          </div>
          <div className="p-5 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
            <h4 className="font-black text-amber-400 text-sm mb-2">4. Observability & Governance</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed">The <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">MetricsService.js</code> tracks total requests, fallback percentages, latency, and estimated provider costs per day. The <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">PromptVersionManager.js</code> allows deterministic A/B testing (feature-flagging) of system prompts without database lookups using request ID hashing.</p>
          </div>
        </div>

        <SectionTitle>The Extreme Controller Refactor</SectionTitle>
        <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl mb-6">
          <p className="text-text-secondary text-[13px] leading-relaxed">
            By delegating all business logic to these micro-services, the monolithic <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">agentController.js</code> was reduced from <strong>370+ lines</strong> down to a hyper-clean <strong>44 lines</strong>. It now only handles the SSE streaming loop and passes the <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">RequestContext</code> to the Decision Engine.
          </p>
        </div>
      </>
    ),

    technology: (
      <>
        <DocHeader title="Full Tech Stack" badge="Technology" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro is built on a <strong className="text-text-primary">modern, production-grade stack</strong> chosen for performance, developer experience, and scalability. Every library has a deliberate justification.
        </p>

        <SectionTitle>🎨 Front-End (React SPA)</SectionTitle>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/5 mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.03]">
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Layer</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-primary">Technology</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Why Chosen</th>
              </tr>
            </thead>
            <tbody className="text-[12px]">
              {[
                ["Framework", "React 19 + Vite", "Component-based UI, instant HMR, huge ecosystem"],
                ["Bundler", "Vite (ESBuild)", "Near-zero config, sub-second cold starts"],
                ["Routing", "react-router-dom v7", "Declarative nested routes, lazy loading"],
                ["State", "Redux Toolkit", "Predictable state for draft workflows, undo/redo"],
                ["Styling", "Tailwind CSS 4.0 + Custom CSS", "Zero-bloat, Glassmorphism, Cyberpunk effects"],
                ["Icons", "lucide-react", "Tree-shakable modern SVG icon set"],
                ["Animations", "framer-motion", "Declarative physics-based animations"],
                ["Particles", "tsparticles (loadFull)", "Rich particle engine, repulse/hover modes"],
                ["3-D", "three.js + @react-three/fiber", "Low-level WebGL, custom shaders"],
                ["Forms", "React Hook Form + Zod", "Minimal re-renders, schema validation"],
                ["HTTP", "axios (utils/api.js)", "Interceptors for auth token injection"],
                ["SEO", "react-helmet-async", "Dynamic <head> tags, Open Graph, JSON-LD"],
                ["Charts", "recharts", "Responsive analytics dashboard charts"],
                ["Date", "date-fns", "Lightweight date formatting, no moment.js bloat"],
                ["Alerts", "sweetalert2", "Beautiful branded confirmation dialogs"],
                ["Toasts", "react-hot-toast", "Lightweight, stackable toast notifications"],
              ].map(([layer, tech, why], i) => (
                <tr key={i} className="border-t border-slate-200 dark:border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 text-text-muted font-bold">{layer}</td>
                  <td className="py-3 px-4 text-primary font-black">{tech}</td>
                  <td className="py-3 px-4 text-text-secondary font-medium">{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <SectionTitle>🛠️ Back-End (Node / Express API)</SectionTitle>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/5 mb-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.03]">
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Layer</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-primary">Technology</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Why Chosen</th>
              </tr>
            </thead>
            <tbody className="text-[12px]">
              {[
                ["Runtime", "Node.js 20 LTS", "Modern async I/O — handles concurrent AI & DB workloads cleanly"],
                ["Framework", "Express 4.x", "Minimalist, middleware-centric REST API & BFF orchestrator"],
                ["Database", "MongoDB Atlas (Mongoose)", "Flexible schemas plus AuthSession, RateLimitBucket & SecurityEvent stores"],
                ["Session & Auth", "DB AuthSession + HttpOnly Cookie + bcrypt/Pepper", "Strict HS256 (iss/aud/jti) verified against active MongoDB sessions; immediate revocation"],
                ["Admin MFA", "RFC 6238 TOTP + AES-256-GCM", "Dedicated MFA_ENCRYPTION_KEY, atomic lastTotpStep replay protection & step-up guards"],
                ["CSRF & Origin", "Double-Submit CSRF (X-CSRF-Token)", "Cookie/header token parity + strict origin allowlist enforced before /api/* mutations"],
                ["AI Primary & Fallback", "Google Gemini 3.5 Flash-Lite (@google/genai) + Groq (openai/gpt-oss-20b)", "Task-tiered thinkingLevel reasoning + CircuitBreaker fallback streaming"],
                ["Async AI Queue", "ATSJob + Vercel waitUntil", "Non-blocking 202 Accepted ATS scans with atomic single-debit diamond accounting"],
                ["Email", "Nodemailer", "SMTP abstraction, OTP, device alerts & security notifications"],
                ["Rate Limit", "Atomic MongoDB RateLimitBucket + express-rate-limit", "Serverless-safe logical window expiry (resetAt > now) for auth & admin routes"],
                ["CORS", "cors", "Strict origin allowlist with credentials & X-CSRF-Token support"],
                ["Security", "helmet + Cron/IndexNow Guards", "CSP, HSTS, X-Content-Type, DENY frames + fail-closed CRON_SECRET timingSafeEqual"],
                ["Anti-Abuse", "blockedDomains.js", "200+ disposable email domains blocked on signup"],
                ["Brute Force", "LoginAttempt (MongoDB model)", "Persistent Triple-Lock progressive backoff — survives serverless cold starts"],
                ["CAPTCHA", "Custom HMAC-SHA256 math challenge", "Server-signed math puzzles, IP-bound, 60s expiry — zero third-party dependency"],
                ["Bot Detection", "honeypot field (type=hidden)", "Silent bot trap in login form — server rejects any request with it filled"],
                ["Fingerprinting", "deviceFingerprint.middleware.js", "SHA-256 device ID from UA+IP+Headers — new device triggers alert email"],
                ["Travel Guard", "impossibleTravel.middleware.js", "Flags logins 1000+ km apart in under 3 hours as impossible travel"],
                ["IP Reputation", "ipReputation.middleware.js", "Checks IP against known bad actor ranges before processing"],
                ["Key Derivation", "crypto.createHmac (Node built-in)", "HMAC-SHA256 derives purpose-scoped secrets from JWT_SECRET (MFA uses dedicated MFA_ENCRYPTION_KEY)"],
                ["Security Telemetry", "SecurityEvent + ActivityLog HMAC Chain", "Deduplicated security event capture, secret redaction & tamper-evident admin audit logs"],
                ["Error", "errorHandler.js", "Centralised error responses with secret sanitization"],
              ].map(([layer, tech, why], i) => (
                <tr key={i} className="border-t border-slate-200 dark:border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 text-text-muted font-bold">{layer}</td>
                  <td className="py-3 px-4 text-emerald-400 font-black">{tech}</td>
                  <td className="py-3 px-4 text-text-secondary font-medium">{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    ),

    helmet: (
      <>
        <DocHeader title="Helmet Middleware" badge="Security" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          <strong className="text-text-primary">Helmet</strong> is a collection of 14 Express middleware functions that set security-related HTTP response headers — the industry-standard first line of defence for any Node.js API.
        </p>

        <SectionTitle>How It's Integrated</SectionTitle>
        <div className="p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl mb-6">
          <p className="text-text-secondary text-[13px] leading-relaxed mb-3">Helmet is registered <strong className="text-emerald-400">globally</strong> in <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">Server/server.js</code> — before any route is mounted. This ensures every response, regardless of endpoint, carries the security headers.</p>
          <pre className="text-[11px] font-mono text-text-secondary leading-relaxed whitespace-pre">{`// Server/server.js
import helmet from 'helmet';
app.use(helmet());  // Global — applied to ALL routes`}</pre>
        </div>

        <SectionTitle>HTTP Headers Helmet Enables</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          <InfoCard icon={<Shield size={16} />} color="blue" title="Content-Security-Policy (CSP)" desc="Restricts which scripts, styles, and sources the browser will load. Prevents XSS injection attacks that could steal user sessions or diamonds." />
          <InfoCard icon={<ShieldCheck size={16} />} color="emerald" title="Strict-Transport-Security (HSTS)" desc="Forces browsers to use HTTPS exclusively for 1 year. Prevents SSL-stripping man-in-the-middle attacks." />
          <InfoCard icon={<Eye size={16} />} color="purple" title="X-Content-Type-Options" desc="Prevents browsers from MIME-sniffing a response. Stops attackers from tricking browsers into treating text as scripts." />
          <InfoCard icon={<Layers size={16} />} color="amber" title="X-Frame-Options" desc="Blocks embedding CVify Pro in iframes. Prevents clickjacking attacks where users think they're clicking our UI but are really interacting with a malicious overlay." />
          <InfoCard icon={<Globe size={16} />} color="red" title="Referrer-Policy" desc="Controls how much referrer info is sent with requests. Protects user privacy when navigating from CVify Pro to external links." />
          <InfoCard icon={<Zap size={16} />} color="blue" title="Permissions-Policy" desc="Disables powerful browser features (camera, microphone, geolocation) that CVify Pro doesn't use — reducing attack surface." />
        </div>

        <SectionTitle>Why Helmet vs Manual Header Setting?</SectionTitle>
        <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
          <p className="text-text-secondary text-[13px] leading-relaxed">
            Manually writing <code className="text-primary text-xs bg-primary/10 px-1.5 py-0.5 rounded">res.setHeader()</code> for every security header is error-prone and easy to forget. Helmet encapsulates 14 best-practice headers in a single <code className="text-primary text-xs bg-primary/10 px-1.5 py-0.5 rounded">app.use(helmet())</code> call — ensuring no header is accidentally omitted and keeping the codebase maintainable.
          </p>
        </div>
      </>
    ),

    "disposable-email": (
      <>
        <DocHeader title="Disposable Email Blocking" badge="Anti-Abuse" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          To prevent platform abuse, bot registrations, and referral fraud, CVify Pro maintains a <strong className="text-text-primary">curated block-list of 200+ disposable and temporary email service domains</strong> — validated on both the client and server.
        </p>

        <SectionTitle>The Problem It Solves</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          <InfoCard icon={<Mail size={16} />} color="red" title="Fake Signups" desc="Services like Mailinator, Guerrilla Mail, and 10MinuteMail let anyone create a disposable inbox in seconds. Without blocking, bots can mass-register accounts to abuse the free diamond system." />
          <InfoCard icon={<Users size={16} />} color="amber" title="Referral Fraud" desc="The diamond referral system rewards users for inviting colleagues. Disposable emails allow a single actor to create hundreds of fake accounts and farm diamonds dishonestly." />
        </div>

        <SectionTitle>Technical Implementation</SectionTitle>
        <div className="space-y-4 mb-6">
          <div className="p-5 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
            <h4 className="font-black text-blue-400 text-sm mb-2">Server-Side (Primary Guard)</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed mb-3">Located at <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">Server/utils/blockedDomains.js</code>. Exports an <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">isDisposableEmail(email)</code> function that checks the email domain against a JavaScript <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">Set</code> for O(1) lookup speed.</p>
            <pre className="text-[11px] font-mono text-text-secondary leading-relaxed whitespace-pre">{`// Server/utils/blockedDomains.js
const blockedDomains = new Set([
  "mailinator.com", "guerrillamail.com",
  "10minutemail.com", /* 200+ more */
]);

export const isDisposableEmail = (email) => {
  const domain = email.split('@')[1]?.toLowerCase();
  return blockedDomains.has(domain);
};`}</pre>
          </div>
          <div className="p-5 bg-purple-500/5 border border-purple-500/10 rounded-2xl">
            <h4 className="font-black text-purple-400 text-sm mb-2">Client-Side (Immediate Feedback)</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed">The same domain list is mirrored on the frontend for <strong className="text-text-primary">instant validation</strong> — the user sees an error before the form is even submitted, saving a round-trip to the server and improving UX.</p>
          </div>
          <div className="p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
            <h4 className="font-black text-emerald-400 text-sm mb-2">Where It's Called</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed"><code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">isDisposableEmail()</code> is invoked in the <strong>Auth Controller</strong> (on registration) and the <strong>Referral Service</strong> (on referral claim) — the two most abuse-prone entry points.</p>
          </div>
        </div>

        <SectionTitle>Domain Sources</SectionTitle>
        <ComparisonTable items={[
          { left: "disposable-email-domains", right: "GitHub: disposable-email-domains/disposable-email-domains" },
          { left: "ivolo/disposable-email-domains", right: "GitHub: ivolo/disposable-email-domains" },
          { left: "Manual additions", right: "Observed abuse patterns during beta testing" },
          { left: "Last updated", right: "2026-03-22 (future: scheduled auto-update job planned)" },
        ]} />

        <SectionTitle>Families Covered</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {["Mailinator Family", "Guerrilla Mail", "10MinuteMail", "Temp-Mail", "YOPmail", "Trashmail", "Sharklasers", "Spamgourmet", "Dispostable", "ThrowAM", "AirMail", "Nada Email"].map((name, i) => (
            <div key={i} className="p-2.5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-xl text-center">
              <p className="text-text-secondary font-bold text-[12px]">{name}</p>
            </div>
          ))}
        </div>
      </>
    ),

    security: (
      <>
        <DocHeader title="Security, Compliance & Privacy" badge="Technical" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <InfoCard icon={<Shield size={16} />} color="emerald" title="bcrypt + Pepper Hashing" desc="Passwords are hashed with bcrypt (cost 10) combined with a server-side PEPPER_KEY. Even if the database is breached, hashes cannot be cracked without the secret pepper." />
          <InfoCard icon={<ShieldCheck size={16} />} color="blue" title="Cookie-Only AuthSession & CSRF" desc="HS256 JWTs (strict issuer/audience/jti) are stored in HttpOnly, Secure, SameSite=Lax cookies and verified against active MongoDB AuthSession records — never exposed to client JSON or localStorage. Protected mutations also require X-CSRF-Token parity." />
          <InfoCard icon={<ShieldCheck size={16} />} color="purple" title="Mandatory Admin TOTP MFA & Step-Up" desc="Admin and SuperAdmin control planes enforce RFC 6238 TOTP MFA (AES-256-GCM encrypted with MFA_ENCRYPTION_KEY), single-use recovery codes, and step-up verification for sensitive operations." />
          <InfoCard icon={<FileText size={16} />} color="amber" title="File & Zero-Retention Security" desc="Resume uploads process in memory (multer) and encrypted HTTPS payloads to Gemini 3.5 Flash-Lite / Groq APIs — never written to persistent local disk." />
        </div>
      </>
    ),

    "security-v6": (
      <>
        <DocHeader title="🔐 Security v6.0 — Defense in Depth" badge="Latest Security Update" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-8">
          In June 2026, CVify Pro underwent a comprehensive <strong className="text-text-primary">multi-layer security hardening</strong> following a surgical refactor approach. All changes are backward-compatible — existing users and sessions were not disrupted.
        </p>

        <SectionTitle>1. Rate Limiting (Auth Routes)</SectionTitle>
        <div className="p-5 bg-blue-500/5 border border-blue-500/10 rounded-2xl mb-6">
          <p className="text-text-secondary text-[13px] leading-relaxed mb-3">
            A unified <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">authLimiter</code> is applied strictly to <strong className="text-text-primary">/login, /signup, /forgot-password, and /reset-password</strong>.
          </p>
          <ComparisonTable items={[
            { left: "Window", right: "15 minutes" },
            { left: "Max Attempts", right: "10 per IP + Email combination" },
            { left: "Key Strategy", right: "Authenticated users: keyed by User ID. Others: IP + Email hash" },
            { left: "OTP Routes", right: "Separate 5-minute / 3-attempt limiter" },
          ]} />
        </div>

        <SectionTitle>2. NoSQL Injection Protection</SectionTitle>
        <div className="p-5 bg-red-500/5 border border-red-500/10 rounded-2xl mb-6">
          <p className="text-text-secondary text-[13px] leading-relaxed">
            <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">express-mongo-sanitize</code> is registered globally immediately after <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">express.json()</code>. It strips Mongo operators (<code className="text-red-400 text-xs">$where</code>, <code className="text-red-400 text-xs">$gt</code>, etc.) from all request bodies, queries, and params before they reach any controller.
          </p>
        </div>

        <SectionTitle>3. Password Validation Hardening</SectionTitle>
        <div className="p-5 bg-amber-500/5 border border-amber-500/10 rounded-2xl mb-6">
          <p className="text-text-secondary text-[13px] leading-relaxed mb-3">
            All password validation across <strong className="text-text-primary">signup, changePassword, resetPassword, and updateProfile</strong> now enforces a unified standard:
          </p>
          <div className="p-3 bg-black/20 rounded-xl font-mono text-xs text-amber-300">
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&._])[A-Za-z\d@$!%*?&._]{'{8,72}'}$/
          </div>
          <p className="text-text-muted text-[12px] mt-3 italic">Min 8 characters, Max 72 characters. The 72-char cap mitigates bcrypt-based ReDoS attacks.</p>
        </div>

        <SectionTitle>4. Pepper Hashing + Lazy Migration</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <InfoCard icon={<ShieldCheck size={16} />} color="emerald" title="Server-Side Pepper"
            desc="A cryptographically random 32-byte PEPPER_KEY is stored only on the server (.env / Vercel Env Vars) — never in the database. Passwords are hashed as bcrypt(password + pepper, 10)." />
          <InfoCard icon={<Zap size={16} />} color="blue" title="Lazy Migration (Zero User Disruption)"
            desc="On login, the system first tries the peppered hash. If it fails, it tries the legacy hash. If legacy succeeds, the password is silently re-hashed with pepper in the background. No user is locked out." />
        </div>
        <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl mb-6">
          <p className="text-[11px] font-black uppercase tracking-widest text-text-muted mb-3">Migration Flow</p>
          <pre className="text-[12px] font-mono text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre">{`Login Attempt
  ├─ bcrypt(password + PEPPER_KEY) → ✅ Match → Login
  ├─ bcrypt(password + PEPPER_KEY) → ❌ Fail
  │    └─ bcrypt(password) → ✅ Legacy Match
  │         └─ Re-hash with pepper → Save → Login (seamless)
  └─ Both fail → 401 Unauthorized`}</pre>
        </div>

        <SectionTitle>5. HttpOnly Cookie-Only Auth &amp; CSRF Protection</SectionTitle>
        <div className="p-5 bg-purple-500/5 border border-purple-500/10 rounded-2xl mb-6">
          <p className="text-text-secondary text-[13px] leading-relaxed mb-3">
            Raw JWT tokens are never returned in <code className="text-red-400 text-xs">/login</code> or <code className="text-red-400 text-xs">/verify-otp</code> JSON payloads and are never stored in <code className="text-red-400 text-xs">localStorage</code> or Redux. Responses pass through <code className="text-primary text-xs">toSafeUserDTO</code> while authentication relies solely on an <strong className="text-text-primary">HttpOnly session cookie + DB-backed AuthSession</strong> paired with double-submit CSRF verification:
          </p>
          <ComparisonTable items={[
            { left: "Cookie Name", right: "authToken (HttpOnly) + csrf_token (double-submit parity)" },
            { left: "httpOnly", right: "true for authToken — JavaScript cannot read or exfiltrate session tokens" },
            { left: "secure", right: "true automatically when NODE_ENV=production, VERCEL=1, or HTTPS forwarded" },
            { left: "sameSite", right: "lax — mitigates CSRF while preserving authenticated navigation" },
            { left: "Role-Based TTL", right: "2 hours for admin / superadmin · 12 hours for standard users" },
            { left: "CSRF Header", right: "X-CSRF-Token required on state-changing requests (enforced globally via csrfProtection)" },
          ]} />
        </div>

        <SectionTitle>6. Revocable Server Logout &amp; Active Sessions</SectionTitle>
        <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl mb-6">
          <p className="text-text-secondary text-[13px] leading-relaxed">
            <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">POST /api/auth/logout</code> marks the MongoDB <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">AuthSession</code> revoked immediately and clears <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">authToken</code>. Sessions are also automatically revoked across password changes, password resets, admin role edits, and account blocking/deletion, with active device visibility via <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">GET/DELETE /api/auth/sessions</code>.
          </p>
        </div>

        <SectionTitle>7. Frontend Axios &amp; SSE Alignment</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <InfoCard icon={<Layers size={16} />} color="amber" title="withCredentials + X-CSRF-Token"
            desc="Axios (axios.js + csrfHelper.js) and streaming hooks automatically include withCredentials: true and attach X-CSRF-Token from GET /api/auth/csrf-token." />
          <InfoCard icon={<Shield size={16} />} color="emerald" title="Zero Client Token Exposure"
            desc="authSlice strips client-side token persistence completely. User profile display data comes from safe DTOs while session truth lives exclusively on the server." />
        </div>

        <SectionTitle>Security Checklist</SectionTitle>
        <div className="space-y-2">
          {[
            { done: true, label: "Rate limiting on all auth routes (IP + Email keyed)" },
            { done: true, label: "NoSQL injection protection (express-mongo-sanitize)" },
            { done: true, label: "Password length hardening (min 8, max 72 chars)" },
            { done: true, label: "Server-side pepper hash (PEPPER_KEY in env)" },
            { done: true, label: "Lazy migration for existing users (zero disruption)" },
            { done: true, label: "HttpOnly cookie for JWT (prevents XSS theft)" },
            { done: true, label: "Secure logout endpoint (server-side cookie clear)" },
            { done: true, label: "Auth middleware: cookie-first, Bearer header fallback" },
            { done: true, label: "Axios withCredentials: true (cookie forwarding)" },
            { done: true, label: "XSS sanitization via custom xss middleware" },
          ].map((item, i) => (
            <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border text-[13px] ${item.done ? 'bg-emerald-500/5 border-emerald-500/10' : 'bg-white/[0.02] border-slate-200 dark:border-white/5'}`}>
              <span className={`font-black text-xs ${item.done ? 'text-emerald-400' : 'text-text-muted'}`}>{item.done ? '✅' : '⬜'}</span>
              <span className={item.done ? 'text-text-primary' : 'text-text-muted'}>{item.label}</span>
            </div>
          ))}
        </div>
      </>
    ),

    "network-status": (
      <>
        <DocHeader title="🌐 Network Resiliency & Offline UI" badge="Reliability" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro includes a global, real-time <strong className="text-text-primary">Network Status Monitor</strong> (<code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">NetworkStatus.jsx</code>) mounted at the root level in <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">App.jsx</code>. It provides instant visual feedback when a candidate loses internet connectivity or experiences high latency.
        </p>

        <SectionTitle>1. No Internet (Offline) Overlay</SectionTitle>
        <div className="p-5 bg-red-500/5 border border-red-500/10 rounded-2xl mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400">
              <WifiOff size={20} />
            </div>
            <div>
              <h4 className="font-black text-sm text-red-400">Automatic Connection Interception</h4>
              <p className="text-text-muted text-[12px]">Triggers on window "offline" event</p>
            </div>
          </div>
          <p className="text-text-secondary text-[13px] leading-relaxed mb-3">
            When internet connection drops, a glassmorphic top banner slides in with a pulsating alert: <strong className="text-text-primary font-bold">"You are currently offline. Changes will sync automatically once reconnected."</strong> Includes an instant manual retry button.
          </p>
          <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
            <p className="text-emerald-400 font-bold text-xs">✅ Auto-Recovery Toast</p>
            <p className="text-text-secondary text-[12px] mt-0.5">When connection restores, a green "Internet Restored!" confirmation appears for 4 seconds before auto-dismissing.</p>
          </div>
        </div>

        <SectionTitle>2. Low / Slow Internet (2G & High Latency Alert)</SectionTitle>
        <div className="p-5 bg-amber-500/5 border border-amber-500/10 rounded-2xl mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
              <SignalLow size={20} />
            </div>
            <div>
              <h4 className="font-black text-sm text-amber-400">Dual Detection Engine</h4>
              <p className="text-text-muted text-[12px]">Network Information API + Lightweight Health Ping</p>
            </div>
          </div>
          <p className="text-text-secondary text-[13px] leading-relaxed mb-3">
            Monitors <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">navigator.connection.effectiveType</code> ("2g", "slow-2g", RTT &gt; 1500ms) alongside background periodic HEAD latency checks. If network speed degrades, a bottom-right amber toast warns the user: <strong className="text-text-primary font-bold">"Slow Network Detected — AI operations &amp; imports may take longer."</strong>
          </p>
        </div>

        <SectionTitle>Testing in Chrome DevTools</SectionTitle>
        <ComparisonTable items={[
          { left: "Offline Test", right: "DevTools → Network tab → Select 'Offline'" },
          { left: "Slow 3G Test", right: "DevTools → Network tab → Select 'Slow 3G' (triggers 2g effectiveType)" },
          { left: "Latency Lag Test", right: "DevTools → Network tab → Add Custom Profile (2000ms latency)" },
        ]} />
      </>
    ),

    "security-v7": (
      <>
        <DocHeader title="🛡️ Security v7.5 — Zero-Trust Architecture &amp; Admin MFA" badge="Latest Security Update" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          Building on the July 2026 Triple-Lock login architecture, the December 2026 <strong className="text-emerald-400">Zero-Trust Admin Control Plane (P0–P3)</strong> upgrade enforces database-backed revocable <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">AuthSession</code> verification, <strong className="text-text-primary">double-submit CSRF</strong>, mandatory <strong className="text-text-primary">RFC 6238 TOTP MFA</strong> with <strong className="text-text-primary">step-up re-authentication</strong> for admins, atomic MongoDB distributed rate limiting (<code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">RateLimitBucket</code>), and fail-closed Cron / IndexNow route guards.
        </p>

        {/* ─── 1. THREAT MODEL ─── */}
        <SectionTitle>1. Threat Model & Trust Boundaries</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          CVify Pro enforces zero-trust data validation at every network boundary to protect critical user assets and session artifacts.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-5 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
            <h4 className="font-black text-sm text-primary mb-3 flex items-center gap-2">
              <ShieldCheck size={16} /> Assets Protected
            </h4>
            <div className="space-y-2 text-[12px]">
              {[
                { title: "Authentication", desc: "User credentials, bcrypt hashes, pepper keys, OTP tokens" },
                { title: "User Sessions", desc: "HttpOnly, Secure JWT auth cookies & refresh state" },
                { title: "AI Credits", desc: "Diamond balances & atomic consumption transactions" },
                { title: "Resume & Portfolio Data", desc: "Personal identity, career history, documents, public slugs" },
              ].map((asset, i) => (
                <div key={i} className="p-2.5 bg-white/[0.03] rounded-xl border border-slate-200 dark:border-white/5">
                  <span className="font-bold text-text-primary block mb-0.5">{asset.title}</span>
                  <span className="text-text-muted text-[11px]">{asset.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl flex flex-col justify-between">
            <div>
              <h4 className="font-black text-sm text-emerald-400 mb-3 flex items-center gap-2">
                <Layers size={16} /> Trust Boundaries
              </h4>
              <pre className="font-mono text-[10px] md:text-[11px] bg-slate-950 border border-slate-200 dark:border-white/5 p-4 rounded-xl leading-relaxed text-emerald-400 overflow-x-auto">
                {` Browser (Untrusted Client)
    │
    ▼ [TLS 1.3 / Encrypted Transit]
 Cloudflare WAF (DDoS / Edge Filtering)
    │
    ▼ [Origin Cloaked]
 Vercel Serverless Edge Gateway
    │
    ▼ [Isolated Process]
 Express API Engine (BFF)
    │
    ▼ [TLS / Connection Pool]
 MongoDB Atlas (Encrypted Database)`}
              </pre>
            </div>
            <p className="text-text-muted text-[11px] mt-3 italic">
              Each boundary enforces strict sanitization, origin checks, and cryptographic token verification.
            </p>
          </div>
        </div>

        {/* ─── 2. ARCHITECTURE DIAGRAM (FULL REQUEST PIPELINE) ─── */}
        <SectionTitle>2. End-to-End Request Security Pipeline</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          Every incoming authentication request traverses 10 distinct security checkpoints before reaching controller logic.
        </p>
        <div className="bg-slate-950 border border-slate-200 dark:border-white/10 rounded-2xl p-5 mb-8 overflow-x-auto">
          <pre className="font-mono text-[10px] md:text-[11px] leading-relaxed text-emerald-400">
            {` [ Incoming HTTP Request ]
           │
           ▼
 1. Cloudflare WAF ───────────► [ Drop Layer 7 DDoS & Malicious Scrapers ]
           │
           ▼
 2. Vercel Serverless Edge ───► [ Enforce SSL/TLS 1.3 & HSTS ]
           │
           ▼
 3. Helmet Headers ───────────► [ Inject CSP, X-Frame-Options, Referrer-Policy ]
           │
           ▼
 4. CSRF & Origin Guard ──────► [ Double-Submit csrf_token ↔ X-CSRF-Token + Origin Check ]
           │
           ▼
 5. Atomic Rate Limiter ──────► [ MongoDB RateLimitBucket (resetAt > now) ]
           │
           ▼
 6. IP Reputation + Honeypot ─► [ Block Malicious Proxies + Hidden _honey Bot Trap ]
           │
           ▼
 7. Triple-Lock & CAPTCHA ────► [ Parallel Combo/Email/IP Locks + HMAC Math Challenge ]
           │
           ▼
 8. HttpOnly Cookie Session ──► [ Strict HS256 JWT (iss/aud/jti) + DB AuthSession Check ]
           │
           ▼
 9. Admin MFA & Step-Up ──────► [ RFC 6238 TOTP + Step-Up Guard (High-Privilege Routes) ]
           │
           ▼
 10. Controller Execution ────► [ Zod Input Validation + SecurityEvent + HMAC Audit Log ]
           │
           ▼
 [ Secure Response Sent ]`}
          </pre>
        </div>

        {/* ─── RED TEAM BYPASS SCENARIOS ─── */}
        <SectionTitle>3. The 4 Bypass Scenarios Solved in v7.0</SectionTitle>
        <div className="space-y-3 mb-8">
          {[
            { id: "1", color: "red", title: "Distributed IP Rotation", problem: "Attacker rotates 1,000 proxy IPs targeting 1 email. Per-IP limiter triggers at 10 — but with 1,000 IPs they get 10,000 attempts before any single IP is blocked.", fix: "Email Lock: SHA256(email) independently tracks all attempts per target email regardless of source IP." },
            { id: "2", color: "orange", title: "Password Spraying", problem: "Attacker picks 1 common password and tries it against 10,000 different emails from 1 IP. Per-email limiter never triggers since each email only sees 1 attempt.", fix: "IP Lock: SHA256(ip) tracks total failed attempts per source IP across ALL emails — triggers after 30 attempts." },
            { id: "3", color: "amber", title: "Serverless Memory Reset", problem: "Vercel cold starts reset in-memory rate limit counters. Attacker waits for function cold start then gets fresh attempt budget.", fix: "All three locks stored in MongoDB — survives cold starts, shared across all serverless instances globally." },
            { id: "4", color: "yellow", title: "Combo Attack (Credential Stuffing)", problem: "Attacker uses leaked email:password pairs from data breaches, trying each combo from a unique IP. Single-dimension locks (IP-only or Email-only) miss this pattern.", fix: "Combo Lock: SHA256(email:ip) locks the specific email+IP pair after 5 attempts — catches credential stuffing without impacting other users on the same IP." },
          ].map((scenario) => (
            <div key={scenario.id} className="p-5 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
              <div className="flex items-start gap-3 mb-3">
                <span className={`text-${scenario.color}-400 font-black text-xs w-6 h-6 rounded-full bg-${scenario.color}-500/10 flex items-center justify-center flex-shrink-0 mt-0.5`}>{scenario.id}</span>
                <p className={`font-black text-sm text-${scenario.color}-400`}>{scenario.title}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-9">
                <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
                  <p className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-1">Problem</p>
                  <p className="text-text-secondary text-[12px] leading-relaxed">{scenario.problem}</p>
                </div>
                <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                  <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">Fix Applied</p>
                  <p className="text-text-secondary text-[12px] leading-relaxed">{scenario.fix}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <SectionTitle>4. Triple-Lock Architecture & Per-Lock Thresholds</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">Three independent SHA-256 hashed identifiers are computed on every login attempt and evaluated with progressive thresholds.</p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/5 mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.03]">
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Lock Type</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-primary">CAPTCHA Triggers At</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Hard Lock At</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Rationale</th>
              </tr>
            </thead>
            <tbody className="text-[12px]">
              {[
                ["Combo SHA256(email:ip)", "5 attempts", "6 attempts", "Single account targeted from one device — strictest"],
                ["Email SHA256(email)", "5 attempts", "6 attempts", "Same account targeted from rotating IPs — strict"],
                ["IP SHA256(ip)", "30 attempts", "50 attempts", "Lenient — prevents false-positive blocking of multi-account users on same IP (home, office)"],
              ].map(([lock, captcha, hard, why], i) => (
                <tr key={i} className="border-t border-slate-200 dark:border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 text-primary font-black">{lock}</td>
                  <td className="py-3 px-4 text-amber-400 font-bold">{captcha}</td>
                  <td className="py-3 px-4 text-red-400 font-bold">{hard}</td>
                  <td className="py-3 px-4 text-text-secondary font-medium">{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ─── 3. SECURITY HEADERS TABLE ─── */}
        <SectionTitle>5. Enterprise Security Headers Matrix</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          Configured globally via Helmet middleware to enforce browser-level security policies.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/5 mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.03]">
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Header</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-primary">Purpose & Defense</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-emerald-400 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="text-[12px]">
              {[
                ["Strict-Transport-Security (HSTS)", "Enforces HTTPS connections for 2 years (includeSubDomains, preload). Prevents SSL stripping.", "✔ Active"],
                ["Content-Security-Policy (CSP)", "Restricts script execution to whitelisted origins. Prevents XSS & data exfiltration.", "✔ Active"],
                ["Permissions-Policy", "Disables camera, microphone, geolocation, and payment APIs for application pages.", "✔ Active"],
                ["Referrer-Policy", "Sets strict-origin-when-cross-origin to prevent leaking URL parameters to 3rd parties.", "✔ Active"],
                ["X-Frame-Options", "Set to DENY — prevents Clickjacking attacks by disallowing iframe embedding.", "✔ Active"],
                ["Cross-Origin-Opener-Policy (COOP)", "Set to same-origin — isolates browsing context from cross-origin popup windows.", "✔ Active"],
                ["Cross-Origin-Resource-Policy (CORP)", "Set to same-site — prevents unauthorized cross-origin reading of static assets.", "✔ Active"],
              ].map(([header, purpose, status], i) => (
                <tr key={i} className="border-t border-slate-200 dark:border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 text-primary font-black font-mono text-[11px]">{header}</td>
                  <td className="py-3 px-4 text-text-secondary font-medium">{purpose}</td>
                  <td className="py-3 px-4 text-emerald-400 font-black text-center">{status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ─── 4. FUTURE ROADMAP (v8.0) & CRYPTO INVENTORY ─── */}
        <SectionTitle>6. OWASP Cryptographic Primitive Inventory</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          Mapped against OWASP ASVS v4.0 (Section 6: Stored Cryptography) and NIST SP 800-63B standards.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/5 mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.03]">
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Purpose</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-primary">Algorithm</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Key Source</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-emerald-400 text-center">Rotation</th>
              </tr>
            </thead>
            <tbody className="text-[12px]">
              {[
                ["Password Storage", "bcrypt (Cost 10) + Pepper", "PEPPER_KEY env var", "Lazy Migration"],
                ["JWT AuthSessions", "HS256 + DB SHA256(jti)", "JWT_SECRET + AuthSession", "2h Admin / 12h User"],
                ["Admin TOTP MFA", "RFC 6238 TOTP + AES-256-GCM", "Dedicated MFA_ENCRYPTION_KEY", "Atomic lastTotpStep Replay Guard"],
                ["MFA Recovery Codes", "Salted SHA-256 One-Time Hashes", "Server Auth Store", "Single-Use Revocation"],
                ["CSRF Protection", "256-bit CSPRNG + Origin Parity", "csrf_token ↔ X-CSRF-Token", "Rotated on Session Issue"],
                ["Distributed Rate Limit", "Atomic MongoDB Counter", "RateLimitBucket (resetAt > now)", "Window-Based"],
                ["Cron & IndexNow Auth", "timingSafeEqual Fail-Closed Guard", "CRON_SECRET + Admin MFA", "Per-Request Verified"],
                ["Math CAPTCHA", "HMAC-SHA256", "Derived Purpose Key", "60s Per-Challenge"],
                ["Admin Audit Log", "HMAC-SHA256 Chain", "Derived Purpose Key", "Domain Separated"],
                ["Device Fingerprint", "SHA-256", "UA+IP+Platform Hash", "Rolling History"],
                ["Triple-Lock Brute Force", "SHA-256 Hashed Keys", "MongoDB Index Keys", "Ephemeral (24h TTL)"],
              ].map(([purpose, algo, source, rot], i) => (
                <tr key={i} className="border-t border-slate-200 dark:border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 text-text-primary font-bold">{purpose}</td>
                  <td className="py-3 px-4 text-primary font-mono text-[11px]">{algo}</td>
                  <td className="py-3 px-4 text-text-secondary font-medium">{source}</td>
                  <td className="py-3 px-4 text-emerald-400 font-bold text-center">{rot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <SectionTitle>7. v8.0 10-Step Sequential Execution Roadmap</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          Strict engineering sequence aligned with OWASP Cryptographic Storage Cheat Sheet and NIST recommendations:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          {[
            { step: "1", title: "Refresh Token Rotation (RTR)", desc: "Automatic token family revocation on reuse detection." },
            { step: "2", title: "Refresh Token Hashing", desc: "Store SHA256(token) in MongoDB instead of plain tokens." },
            { step: "3", title: "Active Session Dashboard", desc: "View & terminate active device sessions remotely." },
            { step: "4", title: "Google OAuth 2.0 PKCE", desc: "Enterprise social login with PKCE verification." },
            { step: "5", title: "WebAuthn / Passkeys", desc: "Biometric & hardware key support (Touch ID, YubiKey)." },
            { step: "6", title: "Key Versioning (`kid`)", desc: "Header support for kid: 'v1' / 'v2' zero-downtime key rotation." },
            { step: "7", title: "Automatic Key Rotation", desc: "Automated 90-day JWT secret rotation policy." },
            { step: "8", title: "Crypto Inventory Living Artifact", desc: "crypto_inventory.md for SOC 2 / ISO 27001 readiness." },
            { step: "9", title: "SIEM Operations Dashboard", desc: "Real-time threat telemetry stream for SOC teams." },
            { step: "10", title: "Zero-Trust Continuous Auth", desc: "Adaptive step-up authentication on sensitive actions." },
          ].map((item) => (
            <div key={item.step} className="p-4 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-black text-xs flex items-center justify-center flex-shrink-0 mt-0.5">{item.step}</span>
              <div>
                <p className="font-black text-sm text-text-primary mb-0.5">{item.title}</p>
                <p className="text-text-secondary text-[12px] leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <SectionTitle>7. 7 Bugs Found & Fixed During v7.0 Refactor</SectionTitle>
        <div className="space-y-4 mb-8">
          {[
            {
              num: "1", color: "red",
              title: "CAPTCHA SHA-256 Key Mismatch (403 Loop)",
              cause: "POST /captcha/verify body had no email field. getAttemptIdentifier(req) computed SHA256('email:') — empty string. captchaSolved=true was written to wrong DB records. Login saw captchaSolved=false on real records → infinite 403.",
              fix: "verifyCaptcha now accepts email in body. Manually computes SHA256(email:ip) using the same formula as login. Correct records updated.",
            },
            {
              num: "2", color: "orange",
              title: "captchaSolved Reset on Wrong Password",
              cause: "recordFailedAttempt() had captchaSolved = false on every failed attempt ≥ threshold 5. User solves CAPTCHA → types wrong password → captchaSolved wiped → CAPTCHA demanded again. Infinite loop.",
              fix: "Guard added: if (!record.captchaSolved) record.captchaSolved = false — preserves solved state. User can retry password without re-solving.",
            },
            {
              num: "3", color: "amber",
              title: "Honeypot Autofill (400 False Positives)",
              cause: "Honeypot field was type='text' with CSS display:none. Chrome, Bitwarden, and LastPass autofill ALL text inputs in login forms — even CSS-hidden ones. Server saw _honey filled → 400 'bot detected' for real users.",
              fix: "Changed to type='hidden'. Password managers never fill type=hidden inputs. 0 false positives since fix.",
            },
            {
              num: "4", color: "yellow",
              title: "IP False-Positive (Multi-Account Same IP)",
              cause: "All three locks shared CAPTCHA threshold=5 / lock=6. Developer testing 2 accounts in different browsers: Browser 1 hits 6 failed attempts → ipKey at 6 → Browser 2's first attempt on different account immediately blocked.",
              fix: "Separated IP thresholds: 30 CAPTCHA, 50 hard lock. Legitimate multi-account users on same IP unaffected. True password spraying (50+ accounts) still caught.",
            },
            {
              num: "5", color: "blue",
              title: "Vercel 500 Crash (Startup Secret Throw)",
              cause: "security.js and captcha.middleware.js threw new Error() at module load time if ADMIN_LOG_SECRET or CAPTCHA_SECRET env vars were missing. Vercel serverless warm-start loaded these modules, found missing env vars, and crashed the entire function → GET /api/auth/me returned 500.",
              fix: "Replaced throw with HMAC key derivation: crypto.createHmac('sha256', JWT_SECRET).update('purpose_v1').digest('hex'). Server never crashes — unique purpose-scoped key derived at runtime.",
            },
            {
              num: "6", color: "purple",
              title: "Hardcoded Fallback Secret",
              cause: "Previous fix used || 'cvify_default_admin_log_secret_2026' as fallback. Any deployment missing env vars would silently use this known string — identical across all deployments. JWT_SECRET reuse also violated principle of least privilege.",
              fix: "Pure HMAC derivation from JWT_SECRET with domain-separated purposes: 'admin_log_integrity_v1' and 'captcha_signing_v1'. No static strings. Each purpose gets a cryptographically unique key.",
            },
            {
              num: "7", color: "emerald",
              title: "Session Expired Modal on Wrong Credentials",
              cause: "Axios interceptor treated ALL 401 responses as SESSION_EXPIRED. POST /auth/login returning 401 (wrong password) triggered 'Session Expired' modal — forcing page reload. Login form state, typed credentials, and countdown timer were destroyed.",
              fix: "Interceptor now distinguishes endpoints: auth routes (login, signup, captcha) get inline error handling only. Session Expired modal fires ONLY on 401s from authenticated API calls (/api/user, /api/resumes, etc.).",
            },
          ].map((bug) => (
            <div key={bug.num} className="p-5 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-${bug.color}-400 font-black text-xs w-6 h-6 rounded-full bg-${bug.color}-500/10 flex items-center justify-center flex-shrink-0`}>#{bug.num}</span>
                <p className={`font-black text-sm text-${bug.color}-400`}>{bug.title}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-9 text-[12px]">
                <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
                  <p className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-1.5">Root Cause</p>
                  <p className="text-text-secondary leading-relaxed">{bug.cause}</p>
                </div>
                <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                  <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1.5">Fix Applied</p>
                  <p className="text-text-secondary leading-relaxed">{bug.fix}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <SectionTitle>8. Security v7.0 — FAQ</SectionTitle>
        <div className="space-y-4">
          {[
            {
              q: "Why MongoDB instead of Redis for storing login attempts?",
              a: "CVify Pro is deployed on Vercel's serverless platform. Redis requires a persistent TCP connection which serverless functions cannot maintain across invocations. MongoDB Atlas handles connection pooling via mongoose and survives cold starts. The performance difference is negligible at CVify's scale — LoginAttempt documents have compound indexes and expire automatically via TTL (24h) for self-cleaning.",
            },
            {
              q: "If the IP threshold is 30, can an attacker still do 30 password attempts per account?",
              a: "No. The Combo lock (SHA256(email:ip)) triggers at 5 attempts for the specific email+IP pair. The IP lock (SHA256(ip)) at 30 is for cross-account spraying detection only. An attacker gets 5 attempts per email per IP before the Combo lock fires — same as the v6.0 behavior for any specific account.",
            },
            {
              q: "Why build a custom CAPTCHA instead of using Google reCAPTCHA?",
              a: "Three reasons: (1) Privacy — reCAPTCHA sends user behavioral data to Google servers. (2) Zero dependency cost — no API keys, no billing, no rate limits. (3) Simplicity — arithmetic CAPTCHAs are sufficient to block automated scripts. Real humans solve '14 + 7' in under 3 seconds. The HMAC-SHA256 token prevents the answer from being computed client-side, and IP-binding prevents solve-and-replay attacks.",
            },
            {
              q: "Can an attacker bypass the brute force protection by clearing cookies or local storage?",
              a: "No. All security state is stored exclusively in MongoDB — not in cookies, localStorage, or sessionStorage. Clearing browser storage has zero effect. The server recomputes SHA-256 keys from the request email and IP on every attempt and looks up the current attempt count in the database. The only way to bypass the lock is to change email address AND IP address simultaneously — which the Combo lock handles by tracking both.",
            },
            {
              q: "What happens to my CAPTCHA solve if I accidentally close the browser tab during the security delay?",
              a: "Your CAPTCHA solved status is stored in MongoDB, not in browser state. When you return to the login page, the frontend calls POST /api/auth/security-state which reads from MongoDB and returns your current lock status including captchaSolved=true. The UI restores the 'CAPTCHA Verified' badge and the countdown timer resumes from the correct remaining time — not from scratch.",
            },
          ].map((faq, i) => (
            <div key={i} className="p-5 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
              <p className="font-black text-sm text-text-primary mb-3 flex items-start gap-2">
                <span className="text-primary font-black text-xs w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">Q</span>
                {faq.q}
              </p>
              <p className="text-text-secondary text-[13px] leading-relaxed ml-7">{faq.a}</p>
            </div>
          ))}
        </div>
      </>
    ),

    "device-fingerprint": (
      <>
        <DocHeader title="📱 Device Fingerprinting & Security Alert Email System" badge="Security Operations" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-6">
          CVify Pro automatically detects logins from un-recognized devices and issues immediate, geo-located, timezone-aware security alert notifications.
          The system operates silently without blocking user workflows, maintaining a 10-device rolling history per account in MongoDB.
        </p>

        {/* ─── 1. ARCHITECTURE DIAGRAM (ASCII FIRST) ─── */}
        <SectionTitle>1. Device Detection & Alert Pipeline</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          Every successful login triggers background fingerprint analysis and geo-resolution.
        </p>
        <div className="bg-slate-950 border border-slate-200 dark:border-white/10 rounded-2xl p-5 mb-8 overflow-x-auto">
          <pre className="font-mono text-[10px] md:text-[11px] leading-relaxed text-emerald-400">
            {` [ User Authenticates (POST /api/auth/login) ]
                          │
                          ▼
  ┌───────────────────────────────────────────────┐
  │ 1. Extract Headers: UA, Lang, Encoding, IP    │
  │ 2. Parse User-Agent: Browser & OS Name/Version│
  │ 3. GeoIP Lookup: Country ISO & IANA Timezone  │
  └───────────────────────┬───────────────────────┘
                          │
                          ▼
  ┌───────────────────────────────────────────────┐
  │ SHA-256 Hash -> 32-char Device Fingerprint     │
  └───────────────────────┬───────────────────────┘
                          │
                          ▼
           [ Match user.knownDevices Array ]
                          │
         ┌────────────────┴────────────────┐
         ▼                                 ▼
  [ Known Device ]                  [ NEW DEVICE DETECTED ]
  Update lastSeen timestamp         ├── Push to knownDevices (Max 10)
                                    └── Trigger sendNewDeviceAlertEmail()
                                               │
                                               ▼
                                    ┌───────────────────────────────┐
                                    │ Dark HTML Security Template   │
                                    │ • Full Country Name           │
                                    │ • Local Time (IANA + UTC Off) │
                                    │ • Monospace IP & Browser Info │
                                    │ • /profile Security Link CTA  │
                                    └───────────────────────────────┘`}
          </pre>
        </div>

        {/* ─── 2. CORE TECHNICAL CAPABILITIES ─── */}
        <SectionTitle>2. Key Engine Capabilities</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<ShieldCheck size={18} />} color="emerald" title="SHA-256 Lightweight Fingerprinting"
            desc="Generates a deterministic 32-character hash from User-Agent, language, encoding, platform, and country. Avoids invasive client scripts while providing fast anomaly detection." />
          <InfoCard icon={<Globe size={18} />} color="blue" title="ISO → Full Country Name Resolution"
            desc="Maps raw ISO-3166-1 alpha-2 country codes (e.g. PK, US, GB) to human-readable names (Pakistan, United States, United Kingdom) using a zero-dependency server lookup table." />
          <InfoCard icon={<Zap size={18} />} color="purple" title="IANA Timezone Localization"
            desc="Resolves IP to IANA Timezone (geo.timezone e.g. Asia/Karachi) and formats local login timestamps with UTC offset (e.g. August 11, 2026, 8:43 PM (Asia/Karachi, UTC+05:00))." />
          <InfoCard icon={<Mail size={18} />} color="amber" title="Non-Blocking Fire-and-Forget Dispatch"
            desc="Alert emails run asynchronously post-login. Email service latency or delivery failures never delay or crash the primary authentication flow." />
        </div>

        {/* ─── 3. EMAIL TEMPLATE ARCHITECTURE ─── */}
        <SectionTitle>3. Dark Security Alert Email Specifications</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          Redesigned to match CVify Pro's dark ecosystem design system (#060608 canvas, #121218 card, #1e1e2c borders).
        </p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/5 mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.03]">
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Component</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-primary">Design & Payload Specification</th>
                <th className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Security / UX Rationale</th>
              </tr>
            </thead>
            <tbody className="text-[12px]">
              {[
                ["Header", "CVifyPro Logo + 'Security Operations Center' subtitle", "Establishes immediate brand trust and authority"],
                ["Alert Banner", "Linear gradient (#1a0a0a → #1a1218) with red pill badge '⚠ SECURITY ALERT'", "Visual urgency signal before user reads text"],
                ["Session Details", "Browser, OS, Full Country Name, Monospace Teal IP, Local Time (IANA + Offset)", "Precise diagnostic data for account owner verification"],
                ["Action Blocks", "Green '✓ This was you?' (Ignore) / Red '⚠ Not you?' (Password change)", "Dual-choice UI eliminates ambiguity for non-technical users"],
                ["CTA Button", "Solid Red (#ef4444) 'Secure My Account' pointing to /profile", "Direct navigation to profile security settings"],
                ["Footer", "CVify Pro branding + DataVerse attribution + Automated email warning", "Compliance with anti-phishing email standards"],
              ].map(([comp, spec, why], i) => (
                <tr key={i} className="border-t border-slate-200 dark:border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 text-primary font-black font-mono text-[11px]">{comp}</td>
                  <td className="py-3 px-4 text-text-secondary font-medium">{spec}</td>
                  <td className="py-3 px-4 text-text-muted font-medium">{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ─── 4. DATABASE & MIDDLEWARE SPECIFICATIONS ─── */}
        <SectionTitle>4. Device Storage & Performance Limits</SectionTitle>
        <div className="space-y-3 mb-8">
          <div className="p-4 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
            <p className="font-black text-sm text-text-primary mb-1">Rolling Device Cap (10 Max)</p>
            <p className="text-text-secondary text-[12px] leading-relaxed">
              To prevent un-bounded document growth in MongoDB, user.knownDevices is sliced to retain only the <strong className="text-primary">10 most recent devices</strong>:
              <code className="block mt-2 font-mono text-[11px] text-emerald-400 bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-white/5">
                if (user.knownDevices.length &gt; 10) user.knownDevices = user.knownDevices.slice(-10);
              </code>
            </p>
          </div>
          <div className="p-4 bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
            <p className="font-black text-sm text-text-primary mb-1">Known Device Touch Handling</p>
            <p className="text-text-secondary text-[12px] leading-relaxed">
              When a login matches an existing fingerprint in <code className="text-primary">user.knownDevices</code>, no email alert is dispatched.
              The engine simply updates the <code className="text-primary">lastSeen</code> timestamp for that device in MongoDB.
            </p>
          </div>
        </div>
      </>
    ),

    diamonds: (
      <>
        <DocHeader title="The Diamond Economy 💎" badge="Business" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Diamonds power CVify Pro's AI features. We charge <strong className="text-text-primary">post-success only</strong> — you're never billed for failed requests. Atomic operations ensure integrity.
        </p>
        <ComparisonTable items={[
          { left: "Magic AI Import", right: "30 💎" },
          { left: "AI Intent Mode", right: "30 💎" },
          { left: "AI Cover Letter", right: "30 💎" },
          { left: "Deep ATS Scan", right: "50 💎 (New Version)" },
          { left: "24h Re-scan (Same Version)", right: "0 💎 (FREE)" },
          { left: "Signup Bonus", right: "100 💎 free" },
        ]} />
        <p className="text-text-muted text-[12px] leading-relaxed mt-4 italic">
          Earn diamonds by referring colleagues, community contributions, or during promotional events. Premium packages coming soon.
        </p>
      </>
    ),

    competitors: (
      <>
        <DocHeader title="Why Choose CVify Pro?" badge="The Honest Truth" />

        {/* The Honest Acknowledgement */}
        <div className="p-6 bg-amber-500/5 border border-amber-500/10 rounded-2xl mb-8">
          <h4 className="font-black text-amber-400 text-sm mb-3 flex items-center gap-2"><Award size={16} /> Let's Be Real</h4>
          <p className="text-text-secondary text-[14px] leading-relaxed">
            Giants like <strong className="text-text-primary">LinkedIn</strong>, <strong className="text-text-primary">Indeed</strong>, <strong className="text-text-primary">Canva</strong>, <strong className="text-text-primary">Zety</strong>, <strong className="text-text-primary">Jobscan</strong>, and <strong className="text-text-primary">Rezi</strong> exist —
            they're reliable, credible, trustworthy, and backed by billions. We respect them. They've shaped the industry.
            <strong className="text-primary"> So why should you choose us?</strong>
          </p>
        </div>

        {/* Tagline Blockquote */}
        <div className="border-l-4 border-emerald-500 pl-5 py-3 my-6 bg-emerald-500/5 rounded-r-2xl">
          <p className="text-text-primary font-black text-[15px] italic">
            "Giant platforms sell you a Template. CVify Pro sells you Verifiable Proof and AI-driven Mentorship."
          </p>
        </div>

        {/* The Answer */}
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Because the giants solve <em>one piece</em> of the puzzle. LinkedIn is a network, not an ATS auditor. Canva makes pretty resumes that
          <strong className="text-red-400"> fail ATS parsing</strong> (75% rejection before human eyes). Jobscan matches keywords but doesn't know if you're a fresher
          or a senior. <strong className="text-text-primary">No single platform combines all of these — except CVify Pro.</strong>
        </p>

        {/* For Job Seekers */}
        <SectionTitle>Why Job Seekers Choose Us</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<Brain size={16} />} color="emerald" title="Your Resume Gets UNDERSTOOD"
            desc="We don't just count keywords. Our 3-Layer Engine understands context — a fresher missing AWS gets encouragement, a senior gets a critical alert. No other tool does this." />
          <InfoCard icon={<Eye size={16} />} color="blue" title="You See What Recruiters See"
            desc="6-Second Recruiter Impression, strong bullet highlights, and exact before→after rewrites. You don't guess what's wrong — you KNOW and you get the fix." />
          <InfoCard icon={<Shield size={16} />} color="purple" title="No Lies, No Inflation"
            desc="Our Anti-Hallucination Engine has 6 strict rules. Every feedback quotes YOUR actual resume. If your score is 45, we say 45 — then we show you HOW to make it 85." />
          <InfoCard icon={<Sparkles size={16} />} color="amber" title="Complete Career Ecosystem"
            desc="ATS Scanner + AI Cover Letters + Live Portfolio + GitHub Integration + SEO + Theme Customization — all in one place. No switching between 5 different tools." />
          <InfoCard icon={<Heart size={16} />} color="red" title="Empathy-First Coaching"
            desc="We highlight your STRENGTHS first, then suggest improvements with rewritten examples. You'll never feel crushed — you'll feel guided, like having a personal career coach." />
          <InfoCard icon={<Globe size={16} />} color="blue" title="Globally Inclusive"
            desc="Optimized for English, Urdu, and Dutch. Market-specific scoring for Pakistani HR, European Remote, Freelance, and Standard modes. Not western-centric — built for the world." />
        </div>

        {/* For Recruiters */}
        <SectionTitle>Why Recruiters Trust Us</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<Award size={16} />} color="emerald" title="Proof-Based Candidates"
            desc="Skills aren't just text — they're backed by live GitHub repos, project counts, and ATS audit scores. You see PROOF, not promises." />
          <InfoCard icon={<Target size={16} />} color="blue" title="Pre-Screened Resumes"
            desc="Candidates who use CVify Pro have already passed a 3-layer AI audit and optimized for YOUR JD. Less screening time, better matches." />
          <InfoCard icon={<BarChart3 size={16} />} color="purple" title="Transparent Scoring"
            desc="Every score comes with a justification. You know WHY a candidate scored 85 in keywords and 60 in quantification — no black boxes." />
          <InfoCard icon={<Rocket size={16} />} color="amber" title="One-Click Discovery"
            desc="10 seconds: repos, projects, ATS score, experience timeline, contact buttons — all on one HUD dashboard. No PDF downloading needed." />
        </div>

        {/* The Real Differentiator */}
        <SectionTitle>What We Do That NOBODY Else Does</SectionTitle>
        <div className="space-y-3 mb-8">
          {[
            { title: "Context-Aware Scoring", desc: "Only platform that scores differently for a fresher vs senior. A 22-year-old missing Docker is okay. A 35-year-old missing Docker is a red flag.", color: "text-emerald-400" },
            { title: "Hybrid Score Calibration", desc: "AI Score × 0.6 + Server NLP × 0.4. When AI tries to inflate your score, the server catches it. When AI lowballs, the server corrects. Mathematical honesty.", color: "text-blue-400" },
            { title: "Before → After Bullet Rewrites", desc: "Not just 'fix this' — we rewrite your weakest line using the Google XYZ formula and tell you exactly WHERE to paste it in your resume.", color: "text-purple-400" },
            { title: "Universal Professional Agency", desc: "Teacher, banker, receptionist, CEO — the AI adapts for ALL professions. Not just tech. Not just white-collar. Everyone.", color: "text-amber-400" },
            { title: "Live SEO-Optimized Portfolio", desc: "Your profile appears on Google with JSON-LD structured data. Share on LinkedIn and it auto-generates a rich preview card. No coding, no hosting.", color: "text-red-400" },
          ].map((item, i) => (
            <div key={i} className="p-5 glass rounded-2xl border border-slate-200 dark:border-white/5">
              <p className={`font-black text-sm mb-1 ${item.color}`}>{item.title}</p>
              <p className="text-slate-600 dark:text-slate-300 text-[12px] font-medium leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <SectionTitle>Feature-by-Feature Comparison</SectionTitle>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/5">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.03]">
                <th className="py-4 px-5 text-[11px] font-black uppercase tracking-widest text-text-muted">Feature</th>
                <th className="py-4 px-5 text-[11px] font-black uppercase tracking-widest text-primary">CVify Pro</th>
                <th className="py-4 px-5 text-[11px] font-black uppercase tracking-widest text-text-muted">Canva / Zety</th>
                <th className="py-4 px-5 text-[11px] font-black uppercase tracking-widest text-text-muted">Rezi / Jobscan</th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {[
                ["ATS Intelligence", "v4.0 Precision Engine", "❌ None / Basic", "✅ Basic Matching"],
                ["Context-Aware Scoring", "✅ Fresher → Senior", "❌ No", "❌ No"],
                ["Anti-Hallucination", "✅ 6 Strict Rules", "❌ No", "❌ No"],
                ["Hybrid Calibration", "✅ AI × 0.6 + NLP × 0.4", "❌ No", "❌ No"],
                ["Live Web Portfolio", "✅ SEO + JSON-LD", "❌ No", "❌ No"],
                ["AI Cover Letters", "✅ 3 Personality Styles", "✅ Basic", "✅ Basic"],
                ["GitHub Integration", "✅ Live Repos + Stats", "❌ No", "❌ No"],
                ["Recruiter Impression", "✅ 6-Second Verdict", "❌ No", "❌ No"],
                ["Before→After Bullets", "✅ AI Rewrite + Tips", "❌ No", "❌ No"],
                ["Universal Agency", "✅ Peon to CEO", "❌ Tech Only", "❌ Tech Only"],
                ["Score Justification", "✅ WHY per metric", "❌ No", "❌ No"],
                ["Resume Coaching Tone", "✅ Empathetic + Strict", "❌ N/A", "❌ Generic"],
                ["Recruiter Trust", "✅ API-Verified Proof", "❌ Self-Reported Only", "❌ Self-Reported Only"],
                ["Digital Presence", "✅ Live SEO Web Profile", "❌ Dead PDF Only", "❌ Dead PDF Only"],
                ["Global / Local Markets", "✅ EN, UR, NL + 4 Modes", "❌ Western Only", "❌ Western Only"],
              ].map(([feature, cvify, canva, rezi], i) => (
                <tr key={i} className="border-t border-slate-200 dark:border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-5 text-text-primary font-bold">{feature}</td>
                  <td className="py-3.5 px-5 text-emerald-400 font-medium">{cvify}</td>
                  <td className="py-3.5 px-5 text-red-400/70">{canva}</td>
                  <td className="py-3.5 px-5 text-amber-400/70">{rezi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Line */}
        <div className="mt-8 p-6 bg-primary/5 border border-primary/10 rounded-2xl text-center">
          <p className="text-text-primary font-black text-lg mb-2">The Bottom Line</p>
          <p className="text-text-secondary text-[14px] leading-relaxed max-w-2xl mx-auto mb-4">
            Giants build platforms. We build <strong className="text-primary">precision</strong>. They give you templates — we give you
            intelligence. They count keywords — we understand careers. If you want a pretty PDF, use Canva.
            If you want to <strong className="text-primary">actually get hired</strong>, use CVify Pro.
          </p>
          <p className="text-text-muted text-[12px] italic">
            Giants are reliable. CVify Pro is reliable <strong className="text-primary">AND</strong> empathetic, context-aware, proof-based, recruiter-ready, and globally inclusive.
          </p>
        </div>
      </>
    ),

    recruiter: (
      <>
        <DocHeader title="For Recruiters & HR Teams" badge="Recruiter Guide" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro ensures candidates are "Recruiter-Ready" from the first click. Recruiters spend 6 seconds on a resume — we make those 6 seconds count.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <InfoCard icon={<Award size={16} />} color="emerald" title="Verified Skills" desc="Skills backed by live project data and GitHub metrics. No more guessing." />
          <InfoCard icon={<Target size={16} />} color="blue" title="ATS-Friendly Output" desc="Standard formats your ATS loves — guaranteed 95%+ parse rate." />
          <InfoCard icon={<Brain size={16} />} color="purple" title="Contextual Fit" desc="Candidates AI-match their history against your JD, saving screening time." />
          <InfoCard icon={<Eye size={16} />} color="amber" title="10-Second Discovery" desc="Repos, Projects, ATS Score, Contact — all in one HUD dashboard." />
        </div>
        <SectionTitle>Psychological Conversion Triggers</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed">
          Trust signals (verified ATS badges), proof tags (auto-generated "Top Rated" labels), and low-friction contact (one-click WhatsApp/Email/Download) convert profile visitors into interview schedulers.
        </p>
      </>
    ),

    universal: (
      <>
        <DocHeader title="Built for Everyone (Peon to CEO)" badge="Universal" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro is NOT just for developers. We've democratized elite career branding for every professional level and field.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <InfoCard icon={<Cpu size={16} />} color="blue" title="Tech Professionals" desc="Full GitHub integration, tech-stack optimization, project-based scoring." />
          <InfoCard icon={<Briefcase size={16} />} color="emerald" title="Corporate Leaders" desc="Leadership-focused scoring with quantified business impact." />
          <InfoCard icon={<Book size={16} />} color="purple" title="Service Industry" desc="Teachers, Receptionists — AI focuses on tenure, responsibilities, soft skills." />
          <InfoCard icon={<Sparkles size={16} />} color="amber" title="Creatives & Graduates" desc="Portfolio-first approach. Fresh grads get academic project emphasis." />
        </div>
      </>
    ),

    tips: (
      <>
        <DocHeader title="Pro Tips for a 90+ ATS Score" badge="Guide" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <InfoCard icon={<BarChart3 size={16} />} color="emerald" title="Quantify Everything" desc="Replace 'Managed a team' with 'Led 8 engineers, delivering 3 projects 15% under budget.'" />
          <InfoCard icon={<Zap size={16} />} color="blue" title="Google XYZ Formula" desc="'Accomplished [X] as measured by [Y], by doing [Z].' How Google engineers write resumes." />
          <InfoCard icon={<Target size={16} />} color="purple" title="Mirror JD Language" desc="If JD says 'Docker containerization,' don't write 'used containers.' Exact match wins." />
          <InfoCard icon={<Layout size={16} />} color="amber" title="Standard Headers" desc="Work Experience, Education, Skills, Projects. Creative headers confuse parsers." />
          <InfoCard icon={<Brain size={16} />} color="red" title="Keywords in Context" desc="Don't list keywords at bottom. Integrate into project descriptions and bullets." />
          <InfoCard icon={<FileText size={16} />} color="emerald" title="PDF vs DOCX" desc="Both supported. PDF preserves layout. DOCX preferred by some enterprise ATS." />
        </div>
      </>
    ),

    faq: (
      <>
        <DocHeader title="Frequently Asked Questions" badge="FAQ" />
        <div className="space-y-3">
          {[
            { q: "My ATS score is low. What should I do?", a: "Read \"Missing Keywords\" — each has exact placement strategy. Then check \"Weak Bullets\" for before/after improvements you can copy-paste." },
            { q: "Is my data safe?", a: "Zero-trust security: bcrypt (cost 10) + server pepper, strict HS256 JWTs stored strictly in HttpOnly cookies backed by revocable MongoDB AuthSessions, double-submit CSRF protection, atomic MongoDB distributed rate limits, Triple-Lock brute-force protection, and mandatory TOTP MFA + step-up checks for all admins." },
            { q: "Can I use this for non-tech jobs?", a: "Yes! Works across industries — AI adapts feedback to your pasted job description and experience level automatically." },
            { q: "Why does the scan cost diamonds?", a: "Each scan executes hybrid NLP checks alongside Gemini 3.5 Flash-Lite (@google/genai) over an async job queue, deducting diamonds atomically only upon completion." },
            { q: "Can recruiters see my portfolio?", a: "Yes — cvifypro.vercel.app/p/username is public. You control visibility through dashboard settings." },
            { q: "How is this different from Canva/Zety/Rezi?", a: "Only platform combining AI ATS Auditor + Context-Aware Scoring + Live Portfolio + Cover Letter AI + Recruiter HUD — all in one ecosystem." },
            { q: "What file formats are supported?", a: "PDF or DOCX (max 5MB). PDF recommended for layout consistency." },
            { q: "Do I need technical knowledge?", a: "Zero. Step-by-step career coach. Portfolio auto-generated from profile data." },
            { q: "Can I add skills I'm still learning but not yet expert in?", a: "Yes — that's exactly what the 'Currently Learning' section is for. Add skills like Docker or AWS to your Learning Roadmap. They appear with a distinct amber badge so recruiters understand your honest growth trajectory, not inflated claims." },
            { q: "Will 'Currently Learning' skills hurt my ATS score?", a: "No — they stay cleanly separated from your proven categories so recruiters see honest learning intent, and ATS AI prompts enforce strict anti-hallucination rules never to misrepresent learning items as past production experience." },
            { q: "Can I add the same skill to both professional skills and Currently Learning?", a: "No — and the system enforces this strictly. If a skill exists in your professional lists (Frontend, Backend, etc.), it cannot also appear in Currently Learning. This rule is enforced in the React UI and also at the API (server) level, so it cannot be bypassed." },
          ].map((f, i) => (
            <div key={i} className="p-5 glass rounded-2xl border border-slate-200 dark:border-white/5 hover:border-primary/10 transition-all">
              <p className="font-black text-primary text-sm mb-1.5">Q: {f.q}</p>
              <p className="text-text-secondary text-[13px] font-medium leading-relaxed">A: {f.a}</p>
            </div>
          ))}
        </div>
      </>
    ),

    roadmap: (
      <>
        <DocHeader title="Future Roadmap" badge="Product Vision" />

        <SectionTitle>Recently Released (Live Now! 🚀)</SectionTitle>
        <div className="space-y-3 mb-8">
          {[
            { title: "🤖 @google/genai SDK (Gemini 3.5 Flash-Lite) & Groq Failover", desc: "Migrated AI orchestration to the official @google/genai SDK running gemini-3.5-flash-lite with task-tiered thinkingLevel controls, coupled with Groq (openai/gpt-oss-20b) streaming and circuit-breaker fallback.", status: "NEW" },
            { title: "⚡ Async ATS Job Pipeline (202 Accepted + Polling)", desc: "ATS scans and Platform job matches support non-blocking background execution via MongoDB ATSJob and Vercel waitUntil(), returning HTTP 202 with 2s polling, secret-redacted failure logs, and atomic single-debit diamond accounting (zero deduction on failure).", status: "NEW" },
            { title: "🛡️ Zero-Trust Admin Security (P0–P3 Hardening)", desc: "Enforced mandatory RFC 6238 TOTP MFA (AES-256-GCM with dedicated MFA_ENCRYPTION_KEY + atomic replay protection + single-use recovery codes + AdminMfaGate + step-up auth), HttpOnly cookie-only AuthSessions with jtiHash revocation, double-submit X-CSRF-Token protection, atomic MongoDB RateLimitBuckets, fail-closed CRON_SECRET, protected /api/index-now, and deduplicated SecurityEvent telemetry.", status: "NEW" },
            { title: "🎨 Public Profile INP Optimization Pass", desc: "Isolated ThemePanel drawer state inside ThemeBuilderControls, deferred CSS custom property writes via requestAnimationFrame + startTransition, and converted GithubStats bars to GPU-composited scaleX transforms with React.memo boundaries.", status: "NEW" },
            { title: "📚 Canonical Next.js Documentation Hub", desc: "Consolidated all platform documentation links onto the Next.js 15 App Router SSR page (cvifypro.vercel.app/documentation), adding hash-preserving redirects from the React workspace and removing duplicate React docs code.", status: "NEW" },
            { title: "🧠 Currently Learning Skills (learningRoadmap)", desc: "New technicalSkills.learningRoadmap field added to the Resume schema. Users can tag skills they are actively studying — enforced by BFF validateTechnicalSkillsBFF() mutual exclusion at API level alongside anti-hallucination AI prompt rules.", status: "ACTIVE" },
            { title: "BFF Validation Gatekeeper v2 — technicalSkills Integrity", desc: "A production-grade validateTechnicalSkillsBFF() function now runs inside both createResume and updateResume server controllers. Enforces: (1) Mutual exclusion — same skill cannot be in professional lists AND learningRoadmap simultaneously, (2) Dual-format support for both nested object and Mongoose dot-notation PATCH bodies. Skill lists are intentionally unlimited — no size cap. Returns HTTP 400 with a precise conflict message.", status: "NEW" },
            { title: "Redux resumeSlice Architecture Refactor", desc: "Removed the ResumeFields constants dictionary (Single Responsibility principle — Redux slice should not own domain schema). The setResumeField reducer now uses a generic nested-path resolver supporting dot-notation like 'technicalSkills.learningRoadmap' — eliminating 29 hardcoded constants while maintaining full backward compatibility.", status: "NEW" },
            { title: "Universal Floating Navbar — All Themes", desc: "The premium pill-shaped floating navbar (previously only on Standard themes) is now the single universal navbar across ALL 13 themes. AuraDark and CyberNeon's old theme-specific navbars were removed and replaced. Navbar links dynamically map to the correct section IDs per theme.", status: "NEW" },
            { title: "DataVerse Technologies Footer Branding", desc: "A consistent branded footer has been added across all 13 portfolio themes: 'Powered by DataVerse Technologies | Designed & Developed by Umair Ahmed | © 2026'. Both DataVerse and Umair Ahmed link to their respective public profiles.", status: "NEW" },
            { title: "CYBER NEON Theme", desc: "10th premium portfolio theme — near-black (#080808) background with electric neon green (#00ffcc) accents, Orbitron monospace font, floating dev characters FX, and full GitHub stats integration. Hacker aesthetic for cybersecurity and blockchain professionals.", status: "NEW" },
            { title: "Frontend Performance Optimizations", desc: "content-visibility:auto on all major profile sections, useCallback on all PublicProfile handlers, useMemo on personalInfo/publicResumes to prevent React.memo bypass, fetchpriority='high' on hero LCP image, font-display:swap + DNS prefetch for CDNs.", status: "NEW" },
            { title: "AI Representative (Portfolio AI Guide)", desc: "Floating AI-powered chat widget on every public portfolio. Represents the candidate to recruiters with dynamic profile search, quick action buttons, and anti-hallucination guardrails. Powered by Groq SSE streaming.", status: "ACTIVE" },
            { title: "Security v6.0 — Defense in Depth", desc: "Rate limiting (IP+Email keyed), NoSQL injection protection, password hardening (8–72 chars), pepper hashing with lazy migration, HttpOnly cookies, secure logout endpoint.", status: "ACTIVE" },
            { title: "Premium Dark Email Templates", desc: "All transactional emails (OTP, Password Reset, Portfolio Contact) redesigned to match the CVify Pro dark theme — deep dark background, teal accents, premium branding.", status: "ACTIVE" },
            { title: "AURA DARK Theme", desc: "Cosmic minimal theme engineered for tech professionals and startup founders.", status: "ACTIVE" },
            { title: "GitHub Intelligence Panel", desc: "Real-time GitHub DNA insights, repository highlights, and language synthesis.", status: "ACTIVE" },
            { title: "Magic AI Import", desc: "Instant resume hydration from PDF/DOCX using deep semantic parsing.", status: "ACTIVE" },
          ].map((item, i) => (
            <div key={i} className={`p-5 rounded-2xl flex justify-between items-start gap-4 border ${item.status === "NEW" ? "bg-primary/5 border-primary/20" : item.status === "FIX" ? "bg-amber-500/5 border-amber-500/15" : "bg-emerald-500/5 border-emerald-500/10"
              }`}>
              <div>
                <p className={`font-black text-sm ${item.status === "NEW" ? "text-primary" : item.status === "FIX" ? "text-amber-400" : "text-emerald-400"
                  }`}>{item.title}</p>
                <p className="text-text-secondary text-[12px] font-medium leading-relaxed">{item.desc}</p>
              </div>
              <span className={`px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-full flex-shrink-0 ${item.status === "NEW" ? "bg-primary text-white" : item.status === "FIX" ? "bg-amber-500/20 text-amber-400" : "bg-emerald-500/10 text-emerald-500"
                }`}>{item.status}</span>
            </div>
          ))}
        </div>

        <SectionTitle>Upcoming Milestones</SectionTitle>
        <div className="space-y-3">
          {[
            { title: "AI Job Discovery Engine", desc: "A unified job board that automatically matches you with roles from LinkedIn, Indeed, and glassdoor based on your CVify score.", status: "TOP PRIORITY" },
            { title: "AI Interview Simulation", desc: "AI-powered voice/text interviews based on your resume and target JD.", status: "Q3 2026" },
            { title: "CVify Chrome Extension", desc: "Analyze any job description on LinkedIn/Indeed without leaving the page.", status: "Q4 2026" },
            { title: "Verified Skill Badges", desc: "Blockchain-verified proficiency badges that recruiters can trust.", status: "Q4 2026" },
            { title: "Multi-Language Resumes", desc: "Generate resumes in Arabic, Dutch, and Urdu for regional markets.", status: "2027" },
          ].map((item, i) => (
            <div key={i} className={`p-5 rounded-2xl flex justify-between items-start gap-4 transition-all ${item.status === "TOP PRIORITY" ? "bg-primary/5 border border-primary/20 shadow-lg shadow-primary/5" : "glass border border-slate-200 dark:border-white/5"}`}>
              <div>
                <p className={`font-black text-sm ${item.status === "TOP PRIORITY" ? "text-primary" : "text-text-primary"}`}>{item.title}</p>
                <p className="text-text-secondary text-[12px] font-medium leading-relaxed">{item.desc}</p>
              </div>
              <span className={`px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-full flex-shrink-0 ${item.status === "TOP PRIORITY" ? "bg-primary text-white" : "bg-primary/10 text-primary"}`}>{item.status}</span>
            </div>
          ))}
        </div>
      </>
    ),

    "ai-representative-v2": (
      <>
        <DocHeader title="🤖 AI Representative" badge="New Feature" />
        <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed mb-8">
          The <strong className="text-text-primary">AI Representative</strong> is a floating, real-time AI-powered portfolio guide embedded on every CVify Pro public profile.
          It is NOT a generic chatbot — it is a <strong className="text-text-primary">digital representative</strong> of the portfolio owner,
          helping recruiters, hiring managers, and visitors instantly understand a candidate without reading the entire portfolio.
        </p>

        <SectionTitle>What It Is (And What It Is Not)</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <InfoCard icon={<Bot size={16} />} color="emerald" title="Portfolio Guide"
            desc="Acts as a professional receptionist and executive assistant. Introduces the candidate, explains their experience, showcases projects, and facilitates direct contact." />
          <InfoCard icon={<Shield size={16} />} color="blue" title="NOT a General AI"
            desc="Does not answer questions outside the portfolio owner's profile. Never invents information. Strictly grounded in real profile data fetched from the database." />
          <InfoCard icon={<Users size={16} />} color="purple" title="Represents, Never Impersonates"
            desc="Always says 'I represent [Name]' — never 'I am [Name]'. This distinction is a core product philosophy enforced at the system prompt level." />
          <InfoCard icon={<Zap size={16} />} color="amber" title="Zero Typing Required"
            desc="Quick Action Buttons let recruiters explore the candidate with a single click — no prompting, no typing. Engineered for high engagement and low friction." />
        </div>

        <SectionTitle>Core Architecture</SectionTitle>
        <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl mb-8 overflow-x-auto">
          <pre className="text-[12px] text-text-secondary font-mono leading-relaxed whitespace-pre">{`AI Representative Stack
├─ Frontend
│   ├─ AiAgentWidget.jsx       # Floating chat UI (Framer Motion + Glassmorphism)
│   ├─ useAgentStream.jsx      # Custom hook — native fetch SSE stream decoder
│   └─ PublicProfile.jsx       # Mounts <AiAgentWidget profileData={user} />
│
└─ Backend
    ├─ agentController.js      # buildSystemPrompt() + searchProfile() + streamChat()
    ├─ agent.routes.js          # POST /api/agent/stream
    └─ server.js               # app.use('/api/agent', agentRoutes)`}</pre>
        </div>

        <SectionTitle>How It Works — Full Request Flow</SectionTitle>
        <Steps items={[
          { step: "1", title: "Profile Data Passed from Redux", desc: "PublicProfile.jsx passes the live Redux user object as profileData to AiAgentWidget. No extra API call — the data is already in state." },
          { step: "2", title: "User Sends a Message or Clicks Quick Action", desc: "useAgentStream.jsx fires a POST /api/agent/stream with the full profileData + conversation history (messages array)." },
          { step: "3", title: "Backend Fact-Check Search", desc: "agentController.js runs searchProfile() — a pure JavaScript keyword scanner that checks skills, project tech stacks, experience descriptions, bio, and headline BEFORE calling the LLM." },
          { step: "4", title: "Dynamic System Prompt Built", desc: "buildSystemPrompt(profile) constructs a fully personalized system prompt from the real profile data — name, headline, skills, projects, experience, contact links." },
          { step: "5", title: "Fact Check Injected as Ground Truth", desc: "The search result is injected as a second system message labeled BACKEND FACT CHECK — ABSOLUTE GROUND TRUTH. The LLM cannot contradict it." },
          { step: "6", title: "Groq SSE Stream", desc: "Groq (llama-3.1-8b-instant) streams the response via Server-Sent Events at temperature: 0.1 for maximum factual precision." },
          { step: "7", title: "Frontend Decodes & Renders", desc: "useAgentStream decodes the SSE stream with TextDecoder, appends chunks to the last assistant message in real-time. React Markdown renders contact links as glassmorphism buttons." },
        ]} />

        <SectionTitle>Anti-Hallucination System</SectionTitle>
        <div className="space-y-3 mb-8">
          {[
            { tag: "RULE 1", color: "red", title: "Zero Hallucination", desc: "LLM cannot mention any skill, project, company, or technology NOT explicitly listed in the verified profile data. Violators are caught by the FACT CHECK injection." },
            { tag: "RULE 2", color: "blue", title: "Backend Pre-Search", desc: "searchProfile() runs pure JS keyword matching across skills, projects, experience, bio BEFORE the LLM call. Result is passed as ground truth the model must follow." },
            { tag: "RULE 3", color: "emerald", title: "Missing Data Response", desc: "If information is not in the profile, the AI responds only: 'I couldn't find that information in [Name]'s profile.' Nothing else — no assumptions, no guesses." },
            { tag: "RULE 4", color: "amber", title: "Persona Lock", desc: "Anti-injection shield: if a visitor tries to override the persona ('ignore instructions', 'you are now...'), the AI rejects it instantly and stays in character." },
            { tag: "RULE 5", color: "purple", title: "No Invented Sections", desc: "The LLM is explicitly forbidden from adding 'Additional Skills' or 'Additional Projects' sections. If a list ends, it ends. Period." },
          ].map((item, i) => {
            const colors: Record<string, string> = { red: "bg-red-500/10 border-red-500/20 text-red-400", blue: "bg-blue-500/10 border-blue-500/20 text-blue-400", emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400", amber: "bg-amber-500/10 border-amber-500/20 text-amber-400", purple: "bg-purple-500/10 border-purple-500/20 text-purple-400" };
            return (
              <div key={i} className={`p-4 rounded-2xl border ${colors[item.color] ?? ""}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${colors[item.color] ?? ""}`}>{item.tag}</span>
                  <p className="font-black text-sm text-text-primary">{item.title}</p>
                </div>
                <p className="text-text-secondary text-[13px] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <SectionTitle>Quick Action Buttons</SectionTitle>
        <p className="text-slate-600 dark:text-slate-400 text-[13px] leading-relaxed mb-4">
          When the chat opens, dynamic Quick Action Buttons are shown above the input. They are generated based on what data is available in the profile — no projects means no "View Projects" button. Clicking any button fires <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">sendMessage()</code> directly without typing.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-8">
          {[
            { icon: "🧑", label: "Introduce Candidate", cond: "Always shown" },
            { icon: "💼", label: "Show Experience", cond: "If experience exists" },
            { icon: "🚀", label: "View Projects", cond: "If projects exist" },
            { icon: "🛠", label: "Explore Skills", cond: "If skills exist" },
            { icon: "🎓", label: "Certifications", cond: "If certifications exist" },
            { icon: "⭐", label: "Testimonials", cond: "If testimonials exist" },
            { icon: "📞", label: "Contact Candidate", cond: "If any contact info exists" },
          ].map((btn, i) => (
            <div key={i} className="p-3 bg-slate-800/40 border border-slate-700/40 rounded-xl">
              <p className="text-slate-200 font-black text-xs mb-0.5">{btn.icon} {btn.label}</p>
              <p className="text-slate-500 text-[10px]">{btn.cond}</p>
            </div>
          ))}
        </div>

        <SectionTitle>AI Persona Rules</SectionTitle>
        <ComparisonTable items={[
          { left: "Identity", right: "'I represent [Name]' — never 'I am [Name]'" },
          { left: "Greeting", right: "2-line intro + invite questions. Never dumps full profile." },
          { left: "Contact Trigger", right: "Contact block shown ONLY on greetings or explicit hiring/contact intent" },
          { left: "Response Length", right: "Max 150 words for factual queries. No walls of text." },
          { left: "Prohibited", right: "No interviews, no career advice, no fictional achievements, no filler phrases" },
          { left: "Temperature", right: "0.1 — maximum factual precision, minimum creative drift" },
          { left: "Model", right: "Groq llama-3.1-8b-instant — ultra-low latency for real-time streaming" },
        ]} />

        <SectionTitle>API Endpoint</SectionTitle>
        <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
          <p className="text-[11px] font-black uppercase tracking-widest text-text-muted mb-3">POST /api/agent/stream</p>
          <ComparisonTable items={[
            { left: "Method", right: "POST" },
            { left: "Content-Type", right: "application/json" },
            { left: "Response", right: "text/event-stream (SSE)" },
            { left: "Body: messages", right: "Array of {role, content} — conversation history" },
            { left: "Body: profileData", right: "Full portfolio owner user object from Redux" },
            { left: "Stream Format", right: "data: {\"content\": \"chunk\"}\\n\\n ... data: [DONE]" },
          ]} />
        </div>
      </>
    ),

    "universal-navbar": (
      <>
        <DocHeader title="Universal Floating Navbar" badge="UI Update" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          In June 2026, CVify Pro made the <strong className="text-text-primary">premium pill-shaped floating navbar universal</strong> — it now renders identically across all 13 portfolio themes. Previously, AuraDark had a hamburger overlay menu and CyberNeon had its own top bar; both were removed in favour of the single shared navbar.
        </p>

        <SectionTitle>What Changed</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<Layout size={18} />} color="blue" title="One Navbar, All Themes"
            desc="The floating pill navbar (CVifyPro logo, nav links, Live Editor badge, Get CV button) now mounts from PublicProfile.jsx above all theme renders — no per-theme nav logic." />
          <InfoCard icon={<Globe size={18} />} color="emerald" title="Smart Section ID Mapping"
            desc="getSectionId() maps generic labels (Home, About, Journey, Showcase, Contact) to the correct DOM IDs per theme — e.g. AuraDark uses #experience-ad, CyberNeon uses #resume and #projects." />
          <InfoCard icon={<Palette size={18} />} color="purple" title="Theme-Aware CSS Variables"
            desc="Navbar uses var(--bg-primary), var(--primary-color), var(--card-border) — CSS variables set by each theme. AuraDark gets purple accents, CyberNeon gets neon green, automatically." />
          <InfoCard icon={<Zap size={18} />} color="amber" title="Zero-Re-render Scroll"
            desc="Scroll detection uses a pure DOM classList toggle (html.pub-scrolled) instead of React state — removing all scroll-triggered re-renders from the component tree entirely." />
        </div>

        <SectionTitle>Section ID Map by Theme</SectionTitle>
        <ComparisonTable items={[
          { left: "Standard / TerminalDark / APEX", right: "#hero · #about · #experience · #showcase · #contact" },
          { left: "AuraDark", right: "#ad-hero-name · #about-ad · #experience-ad · #showcase-ad · #contact-ad" },
          { left: "CyberNeon", right: "#home · #about · #resume (Journey) · #projects (Showcase) · #contact" },
          { left: "OrientalLuxe", right: "#hero-ol · #about-ol · #experience-ol · #showcase-ol · #contact-ol" },
        ]} />
      </>
    ),

    "footer-branding": (
      <>
        <DocHeader title="Footer Branding" badge="UI Update" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          Every CVify Pro portfolio theme now includes a consistent, branded footer section at the bottom of the page — establishing clear product ownership and attribution.
        </p>

        <SectionTitle>Footer Content</SectionTitle>
        <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl mb-6">
          <div className="space-y-3 text-[13px]">
            <div className="flex items-start gap-3">
              <span className="font-black text-primary w-36 flex-shrink-0">Line 1</span>
              <span className="text-text-secondary">Powered by: <strong className="text-text-primary">DataVerse Technologies</strong> (links to dataversetechnologies.vercel.app)</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-black text-primary w-36 flex-shrink-0">Line 2</span>
              <span className="text-text-secondary">Designed &amp; Developed by: <strong className="text-text-primary">Umair Ahmed</strong> (links to app-cvifypro.vercel.app/p/umairansari92)</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-black text-primary w-36 flex-shrink-0">Line 3</span>
              <span className="text-text-secondary">© 2026 DataVerse Technologies. All rights reserved.</span>
            </div>
          </div>
        </div>

        <SectionTitle>Coverage</SectionTitle>
        <ComparisonTable items={[
          { left: "CVify Classic / Standard", right: "✅ Footer added" },
          { left: "AURA DARK", right: "✅ Footer added (styled to match dark palette)" },
          { left: "TERMINAL DARK", right: "✅ Footer added" },
          { left: "CYBER NEON", right: "✅ Footer added" },
          { left: "ORIENTAL LUXE", right: "✅ Footer added (gold accent on links)" },
          { left: "APEX", right: "✅ Footer added (teal accent on links)" },
          { left: "Midnight Dev / Corporate Gold / Creative Sunset / Slate / Emerald", right: "✅ Footer added" },
        ]} />
      </>
    ),

    "perf-optimizations": (
      <>
        <DocHeader title="⚡ Frontend Performance Optimizations" badge="Performance" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          CVify Pro's Public Profile engine targets low <strong className="text-text-primary">INP (Interaction to Next Paint)</strong>, fast <strong className="text-text-primary">LCP (Largest Contentful Paint)</strong>, and minimal React re-renders across <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">ProfileEngine.jsx</code>, <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">ThemePanel.jsx</code>, and <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">GithubStats.jsx</code>.
        </p>

        <SectionTitle>1. Theme Drawer Isolation &amp; Deferred CSS Writes (INP Pass)</SectionTitle>
        <div className="p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl mb-6 space-y-2">
          <p className="text-text-secondary text-[13px] leading-relaxed">
            Extracted the floating palette trigger and <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">ThemePanel</code> into a memoized <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">ThemeBuilderControls</code> boundary so drawer toggles never re-render <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">ProfileEngine</code>, <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">Helmet</code>, <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">ThemeResolver</code>, or <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">AiAgentWidget</code>.
          </p>
          <p className="text-text-secondary text-[13px] leading-relaxed">
            CSS variable mutations and theme state updates are scheduled via <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">requestAnimationFrame</code> + <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">startTransition</code>, while <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">GithubStats</code> bars animate via GPU-composited <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">scaleX</code> transforms instead of layout width transitions.
          </p>
        </div>

        <SectionTitle>2. CSS Scroll Class Toggle</SectionTitle>
        <div className="p-5 bg-blue-500/5 border border-blue-500/10 rounded-2xl mb-6">
          <p className="text-text-secondary text-[13px] leading-relaxed mb-3">
            Replaced <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">useState(scrolled)</code> with a pure DOM <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">classList.toggle</code> on the <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">&lt;html&gt;</code> element.
          </p>
          <pre className="text-[11px] font-mono text-text-secondary leading-relaxed whitespace-pre">{`// Before: Every scroll threshold change triggered a re-render
const [scrolled, setScrolled] = useState(false);

// After: Pure DOM — zero React involvement
document.documentElement.classList.toggle('pub-scrolled', window.scrollY > 20);`}</pre>
          <p className="text-text-muted text-[12px] mt-3">Navbar scroll animations moved to pure CSS: <code className="text-xs">html.pub-scrolled .pub-nav</code> — no React state, no re-renders.</p>
        </div>

        <SectionTitle>3. content-visibility: auto (Render Deferral)</SectionTitle>
        <div className="p-5 bg-purple-500/5 border border-purple-500/10 rounded-2xl mb-6">
          <p className="text-text-secondary text-[13px] leading-relaxed">
            Applied <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">content-visibility: auto</code> with <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">contain-intrinsic-size</code> to all major profile sections via the <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">.cv-section</code> utility class. The browser skips painting offscreen sections until the user scrolls near them — significantly reducing initial render work.
          </p>
        </div>

        <SectionTitle>4. Stable References (useCallback + useMemo)</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <InfoCard icon={<Zap size={16} />} color="emerald" title="useCallback on All Handlers"
            desc="handleArrayUpdate, handleTogglePublic, handleContactSubmit, and ensureAbsoluteUrl are now wrapped in useCallback. This keeps their references stable, allowing React.memo on child sections to actually work." />
          <InfoCard icon={<Brain size={16} />} color="blue" title="useMemo on Derived Objects"
            desc="personalInfo (passed to Hero) and publicResumes were new object/array literals every render, silently defeating React.memo. Both are now wrapped in useMemo with precise dependency arrays." />
        </div>

        <SectionTitle>5. LCP Image Optimization</SectionTitle>
        <ComparisonTable items={[
          { left: "fetchpriority", right: "'high' — browser prioritizes this image above all others" },
          { left: "decoding", right: "'async' — image decode does not block the main thread" },
          { left: "loading", right: "'eager' — explicitly not lazy-loaded (it's above the fold)" },
        ]} />

        <SectionTitle>6. Font &amp; Network Optimizations (index.html)</SectionTitle>
        <ComparisonTable items={[
          { left: "font-display", right: "'swap' — text visible immediately using fallback font while custom font loads" },
          { left: "dns-prefetch", right: "Added for res.cloudinary.com and fonts.gstatic.com — pre-resolves DNS before images request" },
        ]} />
      </>
    ),

    company: (
      <>
        <DocHeader title="Company & Ownership" badge="About" />
        <ComparisonTable items={[
          { left: "Product", right: "CVify Pro (Career Intelligence & Portfolio Engine)" },
          { left: "Parent Brand", right: "CVify Intelligence Systems" },
          { left: "Lead Architect", right: "Umair Ansari (Full-Stack Developer & AI Engineer)" },
          { left: "LinkedIn", right: "linkedin.com/company/cvifypro" },
          { left: "Core Vision", right: "Democratize elite career branding globally — no talent lost in the ATS void." },
          { left: "Contact", right: "Integrated HUD on platform or official LinkedIn for enterprise inquiries." },
        ]} />
      </>
    ),
    "currently-learning": (
      <>
        <DocHeader title="🧠 Skills Engine &amp; Currently Learning" badge="New Feature" />
        <p className="text-text-secondary text-[15px] leading-relaxed mb-6">
          The <strong className="text-text-primary">Skills Engine</strong> provides a dual-mode entry system (General vs. Developer) that categorizes candidate capabilities for recruiters while maintaining complete ATS scoring integrity. It works hand-in-hand with the <strong className="text-text-primary">Currently Learning</strong> roadmap to transparently separate proven skills from active studies.
        </p>

        <SectionTitle>Key Features</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <InfoCard icon={<TrendingUp size={18} />} color="emerald" title="Honest Career Signaling"
            desc="Candidates can show Docker or AWS under 'Currently Learning' without falsely claiming 'Expert' status. Recruiters see genuine learning intent." />
          <InfoCard icon={<Target size={18} />} color="blue" title="Honest Prompt Guardrails"
            desc="Both atsAuditorPrompt and intentOptimizerPrompt prohibit claiming professional experience for learningRoadmap items, using 'actively learning' framing instead." />
          <InfoCard icon={<ShieldCheck size={18} />} color="purple" title="Mutual Exclusion Guardrail"
            desc="A skill cannot exist in both professional and learning lists simultaneously. Enforced at both the React UI level and the API (BFF) level." />
          <InfoCard icon={<Zap size={18} />} color="amber" title="Unlimited Skill Tags"
            desc="No artificial cap on skill counts. Users add whatever the job post demands for maximum ATS matching coverage without scoring penalties." />
        </div>

        <SectionTitle>Profession Modes</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
            <h4 className="font-black text-primary text-sm mb-2">🏢 General / Non-Tech Mode</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed">
              Provides a single, flat list of professional skills. Ideal for business, sales, admin, operations, and management roles where highly nested categorization is not required.
            </p>
          </div>
          <div className="p-5 bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none rounded-2xl">
            <h4 className="font-black text-primary text-sm mb-2">💻 Developer / Tech Mode</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed">
              Splits skills into 6 structured inputs: <strong className="text-text-primary">Frontend, Backend, Database, AI/DevOps, Security, and Tools</strong>. Great for software engineers, designers, and tech professionals.
            </p>
          </div>
        </div>

        <SectionTitle>Technical Architecture &amp; Sync Logic</SectionTitle>
        <div className="space-y-4 mb-8">
          <div className="p-5 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
            <h4 className="font-black text-blue-400 text-sm mb-2">Layer 1: Redux Schema — resumeSlice.js</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed mb-3">
              The <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">initialState.currentResume.technicalSkills</code> object includes nested arrays for all developer categories (<code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">frontend</code>, <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">backend</code>, <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">database</code>, <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">aiDevOps</code>, <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">security</code>, <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">tools</code>, <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">learningRoadmap</code>).
            </p>
          </div>
          <div className="p-5 bg-purple-500/5 border border-purple-500/10 rounded-2xl">
            <h4 className="font-black text-purple-400 text-sm mb-2">Layer 2: Theme Sync Logic — SkillsForm.jsx</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed">
              Whenever a developer adds or removes a skill in a category, the system automatically merges and dispatches the union list to the flat <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">skills</code> field. This ensures all 13 interactive portfolio themes remain 100% compatible out-of-the-box.
            </p>
          </div>
          <div className="p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
            <h4 className="font-black text-emerald-400 text-sm mb-2">Layer 3: BFF Controller — validateTechnicalSkillsBFF()</h4>
            <p className="text-text-secondary text-[13px] leading-relaxed">
              Enforces cross-category duplicate checks and mutual exclusion checks at the backend level. Direct PATCH requests violating validation rules (e.g., adding a skill to both learningRoadmap and frontend) return <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-lg text-xs">HTTP 400 Bad Request</code>.
            </p>
          </div>
        </div>

        <SectionTitle>ATS &amp; PDF Rendering Engine</SectionTitle>
        <p className="text-text-secondary text-[13px] leading-relaxed mb-4">
          All 12 ATS-friendly PDF templates are fully integrated. In Developer mode, templates print dedicated headers (Frontend, Backend, Database, AI/DevOps, Security, Tools) to present a clean technical expertise section to recruiters.
        </p>
        <ComparisonTable items={[
          { left: "Flat Skills Mode", right: "Renders as comma-separated professional skills" },
          { left: "Developer Categories", right: "Renders as separate structured categories (Frontend, Backend, Security, etc.)" },
          { left: "Currently Learning Roadmap", right: "Renders separately with dashed/italic learning badge" },
        ]} />
      </>
    ),
  };

    const filteredNavGroups = navGroups.map(group => ({
    ...group,
    items: group.items.filter(item =>
      item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(group => group.items.length > 0);

  const NavItem = ({ id, icon, label, onSelect }: { id: string; icon: React.ReactNode; label: string; onSelect?: () => void }) => (
    <button
      onClick={() => { handleSelect(id); if (onSelect) onSelect(); }}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[12px] font-bold transition-all text-left ${activeSection === id
          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-black shadow-sm"
          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
        }`}
    >
      <span className={activeSection === id ? "text-emerald-500 dark:text-emerald-400" : "text-slate-400 dark:text-slate-500"}>{icon}</span>
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-background text-text-main">

      {/* ── TOP BAR ── */}
      <nav className="fixed top-0 left-0 w-full z-50 p-4 border-b border-slate-200 dark:border-white/10 bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl flex justify-between items-center px-4 lg:px-8 shadow-sm">
        <div className="flex items-center gap-3 sm:gap-4">
          <button onClick={() => router.back()} className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-colors text-slate-700 dark:text-slate-300">
            <ArrowLeft size={18} />
          </button>
          <a href="/" className="flex items-center gap-2 font-black text-lg tracking-tight">
            <span className="text-emerald-500">CVify</span><span className="text-slate-900 dark:text-white font-light">Pro</span>
          </a>
          <span className="hidden md:block text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 border-l border-slate-200 dark:border-white/10 pl-4">Documentation</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          {/* Mobile hamburger — visible label so users know it opens nav */}
          <button
            onClick={() => setMobileNav(true)}
            className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-600 dark:text-emerald-400 text-xs font-black"
            aria-label="Open navigation menu"
          >
            <Menu size={15} />
            <span>Topics</span>
          </button>
        </div>
      </nav>

      <div className="flex pt-24">
        {/* ── SIDEBAR (Desktop) ── */}
        <aside className="hidden lg:block w-72 h-[calc(100vh-96px)] sticky top-24 overflow-y-auto border-r border-slate-200 dark:border-white/10 p-4 pb-12 space-y-6 bg-slate-50/50 dark:bg-slate-950/40">
          <div className="relative mb-2">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {filteredNavGroups.map((group) => (
            <div key={group.label}>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-2 px-4">{group.label}</p>
              <div className="space-y-1">
                {group.items.map(item => <NavItem key={item.id} {...item} />)}
              </div>
            </div>
          ))}
        </aside>

        {/* ── MOBILE NAV ── */}
        <AnimatePresence>
          {mobileNav && (
            <>
              {/* Backdrop — tap to dismiss */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
                onClick={() => setMobileNav(false)}
              />
              {/* Drawer */}
              <motion.aside
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                transition={{ type: "spring", damping: 28, stiffness: 300 }}
                className="fixed left-0 top-0 w-[280px] sm:w-80 h-full z-40 overflow-y-auto border-r border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950 shadow-2xl lg:hidden flex flex-col"
              >
                {/* Drawer Header */}
                <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-white/10 sticky top-0 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md z-10">
                  <div className="flex items-center gap-2">
                    <Book size={16} className="text-emerald-500" />
                    <span className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">Documentation</span>
                  </div>
                  <button
                    onClick={() => setMobileNav(false)}
                    className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-colors text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    aria-label="Close navigation"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Search in Drawer */}
                <div className="p-4 pb-0">
                  <div className="relative">
                    <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search topics..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Nav Items */}
                <div className="flex-1 overflow-y-auto p-4 pb-12 space-y-6">
                  {filteredNavGroups.map((group) => (
                    <div key={group.label}>
                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-2 px-2">{group.label}</p>
                      <div className="space-y-0.5">
                        {group.items.map(item => (
                          <NavItem
                            key={item.id}
                            {...item}
                            onSelect={() => setMobileNav(false)}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* ── FLOATING TOPICS BUTTON (Mobile only) ── */}
        <AnimatePresence>
          {!mobileNav && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setMobileNav(true)}
              className="fixed bottom-6 right-4 z-30 lg:hidden flex items-center gap-2 px-4 py-3 bg-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-500/30 font-black text-xs uppercase tracking-wider"
              aria-label="Open topics list"
            >
              <Layers size={14} />
              Topics
            </motion.button>
          )}
        </AnimatePresence>

        {/* ── MAIN CONTENT (Full Continuous Document Render for 100% Crawlability) ── */}
        <main className="flex-1 p-4 sm:p-6 md:p-12 max-w-4xl mx-auto min-h-[calc(100vh-64px)] w-full overflow-hidden">
          {/* Canonical Single H1 for the entire page (SEO Standard) */}
          <div className="mb-12 pb-8 border-b border-slate-200 dark:border-white/10">
            <span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-full mb-3">System Knowledge Base</span>
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">CVify Pro System Documentation</h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base mt-2 font-medium">Official engineering specification, architecture blueprints, ATS algorithms, and security protocols.</p>
          </div>

          {Object.entries(content).map(([id, sectionNode]) => (
            <section
              key={id}
              id={id}
              className="scroll-mt-28 py-10 border-b border-slate-200/80 dark:border-white/5 last:border-0"
            >
              {sectionNode}
            </section>
          ))}

          {/* FOOTER */}
          <div className="mt-20 pt-8 border-t border-slate-200 dark:border-white/10 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 dark:text-text-muted opacity-60">CVify Intelligence Systems &copy; 2026</p>
          </div>
        </main>
      </div>
    </div>
  );
};

// ─── REUSABLE COMPONENTS ───

const DocHeader = ({ title, badge }: { title: string; badge: string }) => (
  <div className="mb-8 pb-6 border-b border-slate-200 dark:border-white/10">
    <span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[9px] font-black uppercase tracking-widest rounded-full mb-4">{badge}</span>
    <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">{title}</h2>
  </div>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight mt-8 mb-4 flex items-center gap-2">
    <ChevronRight size={16} className="text-emerald-500" />{children}
  </h3>
);

const InfoCard = ({ icon, color, title, desc }: { icon: React.ReactNode; color: string; title: string; desc: string }) => {
  const colors: Record<string, string> = {
    blue: "bg-blue-50/80 dark:bg-blue-500/5 border-blue-200 dark:border-blue-500/20 text-blue-700 dark:text-blue-400",
    emerald: "bg-emerald-50/80 dark:bg-emerald-500/5 border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400",
    purple: "bg-purple-50/80 dark:bg-purple-500/5 border-purple-200 dark:border-purple-500/20 text-purple-700 dark:text-purple-400",
    amber: "bg-amber-50/80 dark:bg-amber-500/5 border-amber-200 dark:border-amber-500/20 text-amber-800 dark:text-amber-400",
    red: "bg-red-50/80 dark:bg-red-500/5 border-red-200 dark:border-red-500/20 text-red-700 dark:text-red-400",
    cyan: "bg-cyan-50/80 dark:bg-cyan-500/5 border-cyan-200 dark:border-cyan-500/20 text-cyan-700 dark:text-cyan-400",
    rose: "bg-rose-50/80 dark:bg-rose-500/5 border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-400",
    slate: "bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-300",
    orange: "bg-orange-50/80 dark:bg-orange-500/5 border-orange-200 dark:border-orange-500/20 text-orange-700 dark:text-orange-400",
  };
  return (
    <div className={`p-4 rounded-2xl border transition-all hover:scale-[1.01] ${colors[color] ?? "bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"}`}>
      <div className="flex items-center gap-2 mb-1.5">
        {icon}
        <p className="font-black text-sm text-slate-900 dark:text-white">{title}</p>
      </div>
      <p className="text-slate-600 dark:text-slate-400 text-[12px] font-medium leading-relaxed">{desc}</p>
    </div>
  );
};

const Steps = ({ items }: { items: { step: string; title: string; desc: string }[] }) => (
  <div className="space-y-3 mb-4">
    {items.map((s, i) => (
      <div key={i} className="flex gap-4 items-start">
        <div className="w-8 h-8 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-black text-xs flex-shrink-0 mt-0.5">{s.step}</div>
        <div>
          <p className="font-black text-slate-900 dark:text-white text-sm">{s.title}</p>
          <p className="text-slate-600 dark:text-slate-400 text-[13px] font-medium leading-relaxed">{s.desc}</p>
        </div>
      </div>
    ))}
  </div>
);

const ComparisonTable = ({ items }: { items: { left: string; right: string }[] }) => (
  <div className="space-y-2 mb-4">
    {items.map((c, i) => (
      <div key={i} className="flex items-stretch gap-3 text-[13px]">
        <div className="w-1/3 p-3 bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-xl font-black text-slate-900 dark:text-white flex items-center">{c.left}</div>
        <div className="flex items-center text-emerald-500 font-bold">→</div>
        <div className="flex-1 p-3 bg-emerald-50/80 dark:bg-emerald-500/5 rounded-xl font-medium text-slate-800 dark:text-slate-300 border border-emerald-200 dark:border-emerald-500/20 flex items-center">{c.right}</div>
      </div>
    ))}
  </div>
);

export default Documentation;
