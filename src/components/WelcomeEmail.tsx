/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Mail, Copy, Check } from "lucide-react";
import { useState } from "react";

interface Props {
  email: string;
  onUpdate: (value: string) => void;
}

export const WelcomeEmail: React.FC<Props> = ({ email, onUpdate }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border border-black/10 rounded-3xl overflow-hidden shadow-sm">
      <div className="bg-neutral-50 border-b border-black/10 p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
            <Mail size={20} />
          </div>
          <div>
            <h3 className="font-bold text-lg">Email de Bienvenida</h3>
            <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold">Automatización Paso 3</p>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-neutral-500 hover:text-neutral-900 transition-colors bg-white border border-black/5 px-4 py-2 rounded-full"
        >
          {copied ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
          {copied ? "Copiado" : "Copiar Plantilla"}
        </button>
      </div>
      <div className="p-8">
        <div className="bg-neutral-50 border border-black/5 rounded-2xl p-6 font-sans text-neutral-700 leading-relaxed whitespace-pre-wrap min-h-[300px] relative group">
          <textarea
            value={email}
            onChange={(e) => onUpdate(e.target.value)}
            className="w-full bg-transparent border-none focus:ring-0 p-0 resize-none min-h-[300px]"
            placeholder="Escribe aquí el email de bienvenida..."
          />
        </div>
        <div className="mt-6 flex items-center gap-4 text-xs text-neutral-400 italic">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          Este email se enviará automáticamente tras la clasificación del lead en el CRM.
        </div>
      </div>
    </div>
  );
};
