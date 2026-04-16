/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { DecisionMatrix } from "./components/DecisionMatrix";
import { TradeOffs } from "./components/TradeOffs";
import { DefensePitch } from "./components/DefensePitch";
import { WelcomeEmail } from "./components/WelcomeEmail";
import { INITIAL_CRITERIA, INITIAL_TRADE_OFFS, INITIAL_DEFENSE, INITIAL_EMAIL } from "./constants";
import { MatrixRow, TradeOff } from "./types";
import { LayoutDashboard, Scale, Shield, Zap, GraduationCap, RotateCcw, Share2, Check, Sparkles, Loader2, Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { automateDecision } from "./services/geminiService";

export default function App() {
  const [criteria, setCriteria] = useState<MatrixRow[]>(INITIAL_CRITERIA);
  const [tradeOffs, setTradeOffs] = useState<TradeOff[]>(INITIAL_TRADE_OFFS);
  const [pitch, setPitch] = useState<string>(INITIAL_DEFENSE);
  const [email, setEmail] = useState<string>(INITIAL_EMAIL);
  const [shared, setShared] = useState(false);
  const [isAutomating, setIsAutomating] = useState(false);

  const handleUpdateCriterion = (id: string, field: keyof MatrixRow, value: number) => {
    setCriteria((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const handleUpdateTradeOff = (id: string, field: keyof TradeOff, value: string) => {
    setTradeOffs((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [field]: value } : t))
    );
  };

  const handleReset = () => {
    if (window.confirm("¿Estás seguro de que quieres restablecer todos los valores iniciales?")) {
      setCriteria(INITIAL_CRITERIA);
      setTradeOffs(INITIAL_TRADE_OFFS);
      setPitch(INITIAL_DEFENSE);
      setEmail(INITIAL_EMAIL);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  const handleAutomate = async () => {
    setIsAutomating(true);
    try {
      const context = "Domestika e-learning. Automatizar: lead web -> clasificación -> CRM -> email de bienvenida -> creación de tarea comercial. Make vs n8n.";
      const result = await automateDecision(context);
      setCriteria(result.criteria);
      setTradeOffs(result.tradeOffs);
      setPitch(result.pitch);
      setEmail(result.welcomeEmail);
    } catch (error) {
      console.error("Error automating:", error);
      alert("Hubo un error al automatizar con AI. Por favor, inténtalo de nuevo.");
    } finally {
      setIsAutomating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white pb-20">
      {/* Header */}
      <header className="border-b border-black/10 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-neutral-900 rounded-lg flex items-center justify-center text-white">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">Domestika · e-learning</h1>
              <p className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold">Práctica 4: Make vs n8n</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#matrix" className="text-xs uppercase tracking-widest font-bold hover:text-neutral-500 transition-colors">Matriz</a>
            <a href="#email" className="text-xs uppercase tracking-widest font-bold hover:text-neutral-500 transition-colors">Email</a>
            <a href="#tradeoffs" className="text-xs uppercase tracking-widest font-bold hover:text-neutral-500 transition-colors">Trade-offs</a>
            <a href="#defense" className="text-xs uppercase tracking-widest font-bold hover:text-neutral-500 transition-colors">Defensa</a>
            <button 
              onClick={handleAutomate}
              disabled={isAutomating}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAutomating ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
              {isAutomating ? "Automatizando..." : "IA: Automatizar Todo"}
            </button>
            <button 
              onClick={handleReset}
              className="flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-colors"
            >
              <RotateCcw size={12} />
              Restablecer
            </button>
            <button 
              onClick={handleShare}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${shared ? 'bg-green-500 text-white' : 'bg-neutral-900 text-white hover:bg-neutral-800'}`}
            >
              {shared ? <Check size={12} /> : <Share2 size={12} />}
              {shared ? "Copiado" : "Compartir"}
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-12 space-y-24">
        {/* Hero / Context */}
        <section className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-neutral-900 text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full mb-6">
              Encargo de Negocio
            </span>
            <h2 className="font-serif italic text-5xl md:text-6xl mb-8 leading-[1.1]">
              Automatización de Leads y CRM
            </h2>
            <p className="text-xl text-neutral-600 leading-relaxed border-l-2 border-black/10 pl-8 py-2 italic">
              "El equipo duda entre Make (rápido de montar) y n8n (flexible, auto-hospedable). Dirección pide una decisión defendible con criterios ponderados."
            </p>
          </motion.div>
        </section>

        {/* Step 1 & 2 & 3: Matrix */}
        <section id="matrix" className="space-y-8">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-neutral-400">
                <LayoutDashboard size={16} />
                <span className="text-[10px] uppercase tracking-widest font-bold">Paso 01-03</span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight">Matriz de Decisión Ponderada</h3>
            </div>
            <div className="hidden md:block text-right">
              <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold mb-1">Metodología</p>
              <p className="text-xs italic font-serif">Puntuación (1-5) × Peso (1-10)</p>
            </div>
          </div>
          <DecisionMatrix criteria={criteria} onUpdate={handleUpdateCriterion} />
        </section>

        {/* Step: Welcome Email */}
        <section id="email" className="space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-neutral-400">
              <Mail size={16} />
              <span className="text-[10px] uppercase tracking-widest font-bold">Paso: Email de Bienvenida</span>
            </div>
            <h3 className="text-3xl font-bold tracking-tight">Comunicación con el Lead</h3>
            <p className="text-neutral-500 max-w-xl">Diseño de la primera toma de contacto automatizada para Domestika.</p>
          </div>
          <WelcomeEmail email={email} onUpdate={setEmail} />
        </section>

        {/* Step 4: Trade-offs */}
        <section id="tradeoffs" className="space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-neutral-400">
              <Scale size={16} />
              <span className="text-[10px] uppercase tracking-widest font-bold">Paso 04</span>
            </div>
            <h3 className="text-3xl font-bold tracking-tight">Identificación de Trade-offs</h3>
            <p className="text-neutral-500 max-w-xl">"Acepto X para ganar Y". Definimos qué estamos dispuestos a sacrificar para obtener los beneficios estratégicos.</p>
          </div>
          <TradeOffs tradeOffs={tradeOffs} onUpdate={handleUpdateTradeOff} />
        </section>

        {/* Step 5: Defense */}
        <section id="defense" className="space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-neutral-400">
              <Shield size={16} />
              <span className="text-[10px] uppercase tracking-widest font-bold">Paso 05</span>
            </div>
            <h3 className="text-3xl font-bold tracking-tight">Argumentario Final</h3>
          </div>
          <DefensePitch pitch={pitch} onUpdate={setPitch} />
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-black/5 pt-12 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center gap-2 opacity-30 grayscale">
              <GraduationCap size={20} />
              <span className="text-xs font-bold uppercase tracking-widest">Domestika Academy</span>
            </div>
            
            <div className="flex flex-col items-center md:items-end">
              <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold mb-1">Estado Global</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-sm font-serif italic">Fase de Consultoría Activa</span>
              </div>
            </div>
          </div>

          {/* Project Phases Stepper */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { label: "Análisis", status: "complete", desc: "Requisitos Domestika" },
              { label: "Matriz", status: "current", desc: "Make vs n8n" },
              { label: "Comunicación", status: "pending", desc: "Email Bienvenida" },
              { label: "Defensa", status: "pending", desc: "Pitch Dirección" },
              { label: "Aprobación", status: "pending", desc: "Cierre Proyecto" }
            ].map((phase, i) => (
              <div key={phase.label} className="relative">
                <div className={`h-1 w-full rounded-full mb-3 ${
                  phase.status === 'complete' ? 'bg-neutral-900' : 
                  phase.status === 'current' ? 'bg-blue-500' : 'bg-neutral-100'
                }`} />
                <div className="flex flex-col">
                  <span className={`text-[10px] uppercase tracking-widest font-bold ${
                    phase.status === 'pending' ? 'text-neutral-400' : 'text-neutral-900'
                  }`}>
                    {i + 1}. {phase.label}
                  </span>
                  <span className="text-[10px] text-neutral-400 italic">{phase.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
