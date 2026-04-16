/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Criterion {
  id: string;
  name: string;
  description: string;
  weight: number; // 1-10
}

export interface ToolScore {
  make: number; // 1-5
  n8n: number; // 1-5
}

export interface MatrixRow extends Criterion, ToolScore {}

export interface TradeOff {
  id: string;
  sacrifice: string;
  gain: string;
}

export interface AppState {
  criteria: MatrixRow[];
  tradeOffs: TradeOff[];
  defensePitch: string;
  welcomeEmail: string;
}
