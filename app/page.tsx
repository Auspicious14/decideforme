
"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  HelpCircle, 
  Loader2, 
  Sparkles,
  AlertTriangle,
  Zap,
  Target,
  Search,
  Copy
} from "lucide-react";
import { processInput } from "./actions";
import { DecisionPlan } from "@/lib/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const DEMO_TEXT = `Subject: RE: Upcoming Launch & Misc stuff

Hi Team, we really need to get the landing page draft finished. Ideally by EOD tomorrow so Mark can review it before the weekend. Also, does anyone know if the legal team approved the new terms? If they did, we should probably update the footer on the app, but don't do that until the landing page is 100% locked in.

Oh, and someone should check the budget for the Q3 ads, I think we might be over? We need to figure that out before we sign with the agency next Tuesday. I'm not sure which agency we ended up picking though, was it BlueScale or the other one? Let me know.

Thanks,
Alex`;

export default function Home() {
  const [input, setInput] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [result, setResult] = useState<DecisionPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    setIsPending(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append("input", input);

    try {
      const res = await processInput(formData);
      if (res.success && res.data) {
        setResult(res.data);
      } else {
        setError(res.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setIsPending(false);
    }
  };

  const handleDemo = useCallback(() => {
    setInput(DEMO_TEXT);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFB] text-[#1A1A18] selection:bg-[#2EAADC]/20 relative overflow-hidden font-sans">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-linear-to-br from-[#2EAADC]/10 to-transparent blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-linear-to-tr from-amber-500/5 to-transparent blur-[100px]" />
      </div>

      {/* Navigation / Header */}
      <nav className="mx-auto max-w-5xl px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl shadow-lg shadow-black/5 border border-white/20">
            <Image 
              src="/logo.png" 
              alt="DecideForMe Logo" 
              fill 
              className="object-cover"
            />
          </div>
          <span className="text-xl font-bold tracking-tight">DecideForMe</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-[#1A1A18]/60">
          <a href="#how-it-works" className="hover:text-[#2EAADC] transition-colors">How it works</a>
          <button 
            onClick={handleDemo}
            className="px-4 py-2 rounded-full border border-[#E9E9E6] hover:bg-white hover:shadow-sm transition-all"
          >
            Try Demo
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-6 pb-24 relative z-0">
        {/* Hero Section */}
        <section className="pt-12 pb-16 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2EAADC]/10 text-[#2EAADC] mb-8"
          >
            <Sparkles className="h-4 w-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">AI Action Intelligence</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.05]"
          >
            Your thoughts, <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#2EAADC] via-[#0070F3] to-[#2EAADC] bg-size-[200%_auto] animate-gradient-x">fully operational.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-[#1A1A18]/50 max-w-xl leading-relaxed mb-12"
          >
            DecideForMe transforms chaotic inputs into opinionated, high-velocity plans. We extract the urgency, so you can execute the mission.
          </motion.p>

          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="relative group">
              <div className="absolute -inset-0.5 bg-linear-to-r from-[#2EAADC] to-[#0070F3] rounded-[28px] opacity-10 group-focus-within:opacity-30 transition-opacity blur" />
              <div className="relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Paste your messy email, Slack thread, or brief..."
                  className="w-full min-h-[240px] p-8 rounded-[24px] bg-white border border-[#E9E9E6] shadow-xl shadow-black/2 transition-all outline-none resize-none text-lg leading-relaxed placeholder:text-[#1A1A18]/20 focus:border-[#2EAADC]/50"
                />
                <div className="absolute bottom-6 left-8 flex items-center gap-2 text-[#1A1A18]/30">
                  <span className="text-xs font-medium">Shift + Enter to submit</span>
                </div>
                <div className="absolute bottom-6 right-6 flex items-center gap-4">
                  <button
                    type="submit"
                    disabled={!input.trim() || isPending}
                    className={cn(
                      "flex items-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all",
                      "bg-[#1A1A18] text-white hover:bg-black active:scale-95 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed",
                      "shadow-2xl shadow-black/10"
                    )}
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Solving...</span>
                      </>
                    ) : (
                      <>
                        <span>Generate Plan</span>
                        <Zap className="h-5 w-5 fill-current" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
            
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-6 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium flex items-center gap-3"
                >
                  <AlertTriangle className="h-5 w-5" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="space-y-12 py-12 border-t border-[#E9E9E6]"
            >
              {/* Intent Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-[#1A1A18] text-white">
                    <Target className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight uppercase">Master Plan</h2>
                    <p className="text-sm font-medium text-[#1A1A18]/40">Intelligence classification: {result.intent}</p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `plan-${result.intent}.json`;
                    a.click();
                  }}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1A1A18]/60 hover:text-[#2EAADC] transition-colors"
                >
                  <Copy className="h-4 w-4" />
                  Export JSON
                </button>
              </div>

              {/* Do Now */}
              <PlanSection
                title="Do Now"
                subtitle="High-impact immediate actions"
                icon={<Clock className="h-5 w-5" />}
                accentColor="text-red-500"
                bgColor="bg-red-500/10"
                items={result.doNow}
                type="task"
              />

              {/* Do Next */}
              <PlanSection
                title="Do Next"
                subtitle="Strategic follow-up sequence"
                icon={<ArrowRight className="h-5 w-5" />}
                accentColor="text-[#2EAADC]"
                bgColor="bg-[#2EAADC]/10"
                items={result.doNext}
                type="task"
              />

              {/* Needs Clarification */}
              <PlanSection
                title="Refining Requirements"
                subtitle="Uncertainty & missing variables"
                icon={<Search className="h-5 w-5" />}
                accentColor="text-amber-500"
                bgColor="bg-amber-500/10"
                items={result.needsClarification}
                type="clarification"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* SEO / Info Section */}
        {!result && (
          <motion.section 
            id="how-it-works"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="pt-24 grid md:grid-cols-3 gap-12"
          >
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-white border border-[#E9E9E6] shadow-sm flex items-center justify-center">
                <Zap className="h-6 w-6 text-[#2EAADC]" />
              </div>
              <h3 className="font-bold text-lg">Instant Clarity</h3>
              <p className="text-sm text-[#1A1A18]/50 leading-relaxed">Stop parsing long emails. Our AI instantly surfaces what actually needs to be done.</p>
            </div>
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-white border border-[#E9E9E6] shadow-sm flex items-center justify-center">
                <Target className="h-6 w-6 text-red-500" />
              </div>
              <h3 className="font-bold text-lg">Opinionated Logic</h3>
              <p className="text-sm text-[#1A1A18]/50 leading-relaxed">We don't just list tasks; we prioritize based on deadlines and blockers.</p>
            </div>
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-white border border-[#E9E9E6] shadow-sm flex items-center justify-center">
                <HelpCircle className="h-6 w-6 text-amber-500" />
              </div>
              <h3 className="font-bold text-lg">Safe Execution</h3>
              <p className="text-sm text-[#1A1A18]/50 leading-relaxed">Never guess again. If the data is missing, we surface the uncertainty proactively.</p>
            </div>
          </motion.section>
        )}
      </main>

      <footer className="py-16 border-t border-[#E9E9E6] text-center">
        <div className="mx-auto max-w-5xl px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3 grayscale opacity-30">
            <div className="relative h-6 w-6 rounded-lg overflow-hidden border border-[#1A1A18]/20">
              <Image src="/logo.png" alt="DecideForMe Footer" fill className="object-cover" />
            </div>
            <span className="text-xs font-bold tracking-widest uppercase">DecideForMe Intelligence</span>
          </div>
          <p className="text-xs text-[#1A1A18]/30 font-medium tracking-wide">
            © {new Date().getFullYear()} • BUILT FOR HIGH-STAKES PERFORMANCE • NO AUTH REQUIRED
          </p>
          <div className="flex gap-4 text-xs font-bold uppercase tracking-widest text-[#1A1A18]/40">
            <a href="https://x.com/@_auspy_" className="hover:text-[#2EAADC] transition-colors">Twitter</a>
            <a href="https://github.com/auspicious14" className="hover:text-[#2EAADC] transition-colors">Github</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function PlanSection({ 
  title, 
  subtitle, 
  icon, 
  accentColor, 
  bgColor, 
  items, 
  type 
}: { 
  title: string, 
  subtitle: string,
  icon: React.ReactNode, 
  accentColor: string, 
  bgColor: string,
  items: any[], 
  type: 'task' | 'clarification' 
}) {
  if (items.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={cn("p-3 rounded-2xl", bgColor, accentColor)}>
            {icon}
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight">{title}</h3>
            <p className="text-xs font-medium text-[#1A1A18]/30 uppercase tracking-widest">{subtitle}</p>
          </div>
        </div>
        <span className={cn("text-[10px] font-bold px-2 py-1 rounded bg-[#E9E9E6] text-[#1A1A18]/40 border border-[#D9D9D6]")}>
          {items.length} {items.length === 1 ? 'ITEM' : 'ITEMS'}
        </span>
      </div>
      
      <div className="grid gap-6">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative"
          >
            <div className="absolute -inset-2 bg-linear-to-r from-[#2EAADC]/5 to-transparent rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative p-6 md:p-8 rounded-[24px] bg-white border border-[#E9E9E6] shadow-sm hover:shadow-xl hover:shadow-black/2 hover:-translate-y-1 transition-all duration-300">
              {type === 'clarification' ? (
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-amber-500 shrink-0 mt-1" />
                    <p className="font-bold text-xl leading-snug">{item.question}</p>
                  </div>
                  <div className="pl-8 border-l-2 border-amber-500/20 py-1">
                    <p className="text-[#1A1A18]/50 text-sm leading-relaxed italic">
                      <span className="font-bold uppercase text-[10px] tracking-wider not-italic mr-2">Why it matters:</span>
                      {item.whyItMatters}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-start gap-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className={cn("h-5 w-5 shrink-0 mt-1.5 opacity-20 group-hover:opacity-100 group-hover:text-[#2EAADC] transition-all")} />
                      <p className="font-bold text-xl leading-snug">{item.task}</p>
                    </div>
                    {item.deadline && (
                      <span className="shrink-0 px-3 py-1.5 rounded-xl bg-red-50 text-red-600 text-[10px] font-extrabold uppercase tracking-tighter border border-red-100 shadow-sm whitespace-nowrap">
                        BY: {item.deadline}
                      </span>
                    )}
                  </div>
                  <p className="text-[#1A1A18]/50 text-base leading-relaxed pl-8">
                    {item.reason}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
