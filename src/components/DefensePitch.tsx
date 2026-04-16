/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Mic, Play, MessageSquareQuote, Square, Copy, Check, Users, BrainCircuit } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  pitch: string;
  onUpdate: (value: string) => void;
}

const DIRECTOR_FEEDBACK = [
  "El Director Financiero está revisando los costes...",
  "La Directora de Operaciones asiente con la cabeza.",
  "Están comparando Make con n8n en sus notas.",
  "Interés detectado en el plan de mitigación.",
  "El CEO parece convencido por la rapidez de implementación.",
  "Pregunta interna sobre la escalabilidad a largo plazo.",
  "Feedback positivo sobre el enfoque en Domestika.",
];

export const DefensePitch: React.FC<Props> = ({ pitch, onUpdate }) => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [timer, setTimer] = useState(0);
  const [copied, setCopied] = useState(false);
  const [feedbackIdx, setFeedbackIdx] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const scrollRef = useRef<HTMLTextAreaElement>(null);
  const MAX_TIME = 120; // 2 minutes

  useEffect(() => {
    if (isSimulating) {
      intervalRef.current = setInterval(() => {
        setTimer((prev) => {
          if (prev >= MAX_TIME) {
            setIsSimulating(false);
            return prev;
          }
          return prev + 1;
        });
        
        // Change feedback every 15 seconds
        if (timer % 15 === 0) {
          setFeedbackIdx(Math.floor(Math.random() * DIRECTOR_FEEDBACK.length));
        }
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isSimulating, timer]);

  // Auto-scroll effect for teleprompter
  useEffect(() => {
    if (isSimulating && scrollRef.current) {
      const totalHeight = scrollRef.current.scrollHeight - scrollRef.current.clientHeight;
      const progress = timer / MAX_TIME;
      scrollRef.current.scrollTop = totalHeight * progress;
    }
  }, [isSimulating, timer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleToggleSimulation = () => {
    if (isSimulating) {
      setIsSimulating(false);
    } else {
      setTimer(0);
      setIsSimulating(true);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(pitch);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`relative transition-all duration-700 ${isSimulating ? 'z-[100]' : 'z-10'}`}>
      {/* Backdrop for simulation focus */}
      <AnimatePresence>
        {isSimulating && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[-1]"
          />
        )}
      </AnimatePresence>

      <div className={`bg-neutral-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden transition-all duration-500 ${isSimulating ? 'scale-[1.02] shadow-2xl ring-2 ring-white/20' : ''}`}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isSimulating ? 'bg-red-500 animate-pulse' : 'bg-white/10'}`}>
                <Mic size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-serif italic text-2xl">Defensa Estratégica</h3>
                <p className="text-xs uppercase tracking-widest opacity-50">Argumentario de 2 minutos para Dirección</p>
              </div>
            </div>
            
            {!isSimulating && (
              <button 
                onClick={handleCopy}
                className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold opacity-50 hover:opacity-100 transition-opacity bg-white/5 px-3 py-1.5 rounded-full"
              >
                {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                {copied ? "Copiado" : "Copiar Texto"}
              </button>
            )}
          </div>

          {/* Simulation Status Bar */}
          {isSimulating && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/10"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="flex items-center gap-2 text-blue-400">
                  <Users size={16} />
                  <span className="text-[10px] uppercase font-bold tracking-widest">Audiencia: Dirección Domestika</span>
                </div>
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden max-w-[200px]">
                  <motion.div 
                    className="h-full bg-red-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(timer / MAX_TIME) * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 text-green-400">
                <BrainCircuit size={16} className="animate-pulse" />
                <span className="text-[10px] uppercase font-bold tracking-widest italic">{DIRECTOR_FEEDBACK[feedbackIdx]}</span>
              </div>
            </motion.div>
          )}

          <div className="relative">
            <MessageSquareQuote className="absolute -top-4 -left-4 text-white/10 w-12 h-12" />
            <textarea
              ref={scrollRef}
              value={pitch}
              onChange={(e) => onUpdate(e.target.value)}
              readOnly={isSimulating}
              className={`w-full bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 text-2xl font-sans leading-relaxed focus:ring-2 focus:ring-white/20 min-h-[400px] resize-none transition-all ${isSimulating ? 'text-white font-bold' : 'text-white/80'}`}
              placeholder="Escribe aquí tu defensa..."
              style={{ scrollBehavior: 'smooth' }}
            />
            {isSimulating && (
              <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full font-mono text-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full animate-ping" />
                MODO TELEPROMPTER
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={handleToggleSimulation}
                className={`flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base transition-all transform active:scale-95 shadow-lg ${isSimulating ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-white text-black hover:bg-neutral-200'}`}
              >
                {isSimulating ? (
                  <>
                    <Square size={18} fill="currentColor" />
                    Finalizar Defensa
                  </>
                ) : (
                  <>
                    <Play size={18} fill="currentColor" />
                    Iniciar Simulación Real
                  </>
                )}
              </button>
              <div className="flex flex-col">
                <span className="text-xs opacity-50 font-mono">
                  {isSimulating ? "Tiempo de Discurso:" : "Límite de Tiempo:"}
                </span>
                <span className={`text-2xl font-mono font-bold ${isSimulating ? (timer > MAX_TIME * 0.8 ? 'text-red-400' : 'text-green-400') : 'text-white'}`}>
                  {isSimulating ? formatTime(timer) : "2:00 min"}
                </span>
              </div>
            </div>
            
            <div className="flex gap-2 items-center">
              <div className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-red-500 animate-ping' : 'bg-green-500 animate-pulse'}`} />
              <span className="text-[10px] uppercase tracking-tighter opacity-70">
                {isSimulating ? "Presentando a Dirección..." : "Listo para el reto"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
