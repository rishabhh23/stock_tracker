export type Horizon = "LONG" | "SHORT";

export interface Instrument {
  exchange: string;
  instrument_key: string;
  symbol: string;
  name: string;
  horizon?: Horizon;
}

export interface Candle {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface WatchFields {
  symbol: string;
  instrument_key: string;
  name: string;
  last_price?: number;
  prev_close?: number;
  change_5d?: number;
  anchor_price?: number;
}

export interface WatchRow {
  id: string;
  symbol: string;
  instrument_key?: string;
  name?: string;
  last_price?: number;
  prev_close?: number;
  change_5d?: number;
  change_5d_ref_date?: string;
  anchor_price?: number;
  horizon?: Horizon | null;
}
