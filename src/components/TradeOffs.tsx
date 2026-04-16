/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { TradeOff } from "../types";
import { ArrowRight, ShieldCheck } from "lucide-react";

interface Props {
  tradeOffs: TradeOff[];
  onUpdate: (id: string, field: keyof TradeOff, value: string) => void;
}

export const TradeOffs: React.FC<Props> = ({ tradeOffs, onUpdate }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {tradeOffs.map((t, idx) => (
        <div key={t.id} className="relative group">
          <div className="absolute -top-3 -left-3 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-mono text-xs z-10">
            0{idx + 1}
          </div>
          <div className="bg-white border border-black/10 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
            <div className="mb-4">
              <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-bold mb-2">Sacrificio</label>
              <textarea
                value={t.sacrifice}
                onChange={(e) => onUpdate(t.id, "sacrifice", e.target.value)}
                className="w-full bg-neutral-50 border-none rounded-lg p-3 text-sm font-sans focus:ring-2 focus:ring-black/5 resize-none h-20"
              />
            </div>
            <div className="flex justify-center my-2 text-neutral-300">
              <ArrowRight size={20} />
            </div>
            <div className="mt-auto">
              <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-bold mb-2">Ganancia</label>
              <textarea
                value={t.gain}
                onChange={(e) => onUpdate(t.id, "gain", e.target.value)}
                className="w-full bg-neutral-900 text-white border-none rounded-lg p-3 text-sm font-sans focus:ring-2 focus:ring-white/10 resize-none h-20"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
