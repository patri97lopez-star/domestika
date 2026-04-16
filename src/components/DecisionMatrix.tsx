/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { MatrixRow } from "../types";
import { Star, Info, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

interface Props {
  criteria: MatrixRow[];
  onUpdate: (id: string, field: keyof MatrixRow, value: number) => void;
}

export const DecisionMatrix: React.FC<Props> = ({ criteria, onUpdate }) => {
  const calculateTotal = (tool: "make" | "n8n") => {
    return criteria.reduce((acc, curr) => acc + curr[tool] * curr.weight, 0);
  };

  const makeTotal = calculateTotal("make");
  const n8nTotal = calculateTotal("n8n");
  const winner = makeTotal > n8nTotal ? "Make" : n8nTotal > makeTotal ? "n8n" : "Empate";

  return (
    <div className="bg-white border border-black/10 rounded-xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-neutral-50 border-bottom border-black/10">
              <th className="p-4 font-serif italic text-xs uppercase tracking-wider opacity-50">Criterio</th>
              <th className="p-4 font-serif italic text-xs uppercase tracking-wider opacity-50 text-center">Peso (1-10)</th>
              <th className="p-4 font-serif italic text-xs uppercase tracking-wider opacity-50 text-center">Make (1-5)</th>
              <th className="p-4 font-serif italic text-xs uppercase tracking-wider opacity-50 text-center">n8n (1-5)</th>
              <th className="p-4 font-serif italic text-xs uppercase tracking-wider opacity-50 text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody className="font-sans">
            {criteria.map((row) => (
              <tr key={row.id} className="border-b border-black/5 hover:bg-neutral-50 transition-colors group">
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-neutral-900">{row.name}</span>
                    <span className="text-xs text-neutral-500 flex items-center gap-1 mt-1">
                      <Info size={12} /> {row.description}
                    </span>
                  </div>
                </td>
                <td className="p-4 text-center">
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={row.weight}
                    onChange={(e) => onUpdate(row.id, "weight", parseInt(e.target.value) || 0)}
                    className="w-16 text-center bg-neutral-100 border-none rounded py-1 font-mono text-sm focus:ring-2 focus:ring-black/5"
                  />
                </td>
                <td className="p-4 text-center">
                  <select
                    value={row.make}
                    onChange={(e) => onUpdate(row.id, "make", parseInt(e.target.value))}
                    className="bg-neutral-100 border-none rounded py-1 px-2 font-mono text-sm focus:ring-2 focus:ring-black/5"
                  >
                    {[1, 2, 3, 4, 5].map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </td>
                <td className="p-4 text-center">
                  <select
                    value={row.n8n}
                    onChange={(e) => onUpdate(row.id, "n8n", parseInt(e.target.value))}
                    className="bg-neutral-100 border-none rounded py-1 px-2 font-mono text-sm focus:ring-2 focus:ring-black/5"
                  >
                    {[1, 2, 3, 4, 5].map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </td>
                <td className="p-4 text-right font-mono text-sm">
                  <div className="flex flex-col items-end">
                    <span className="text-blue-600">M: {row.make * row.weight}</span>
                    <span className="text-orange-600">N: {row.n8n * row.weight}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-neutral-900 text-white">
              <td colSpan={2} className="p-6 font-serif italic text-lg">Puntuación Total Ponderada</td>
              <td className="p-6 text-center">
                <div className="flex flex-col items-center">
                  <span className="text-xs uppercase opacity-60 mb-1">Make</span>
                  <span className="text-2xl font-mono font-bold">{makeTotal}</span>
                </div>
              </td>
              <td className="p-6 text-center">
                <div className="flex flex-col items-center">
                  <span className="text-xs uppercase opacity-60 mb-1">n8n</span>
                  <span className="text-2xl font-mono font-bold">{n8nTotal}</span>
                </div>
              </td>
              <td className="p-6 text-right">
                <motion.div
                  key={winner}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20"
                >
                  <TrendingUp size={16} />
                  <span className="text-sm font-bold uppercase tracking-widest">Gana: {winner}</span>
                </motion.div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
