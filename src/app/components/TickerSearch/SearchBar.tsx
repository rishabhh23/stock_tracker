"use client";

import { useState } from "react";
import useSuggestions from "@/app/hooks/useSuggestions";
import { Instrument, Horizon } from "@/app/types";

type Props = {
  onSelect: (i: Instrument & { horizon: Horizon }) => void; // CHANGED
};

export default function SearchBar({ onSelect }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [horizon, setHorizon] = useState<Horizon>("SHORT");

  const { suggestions, isLoading, error } = useSuggestions(query);

  return (
    <div className="relative w-full max-w-md mx-auto flex flex-col items-center gap-3">
      <label className="text-center text-slate-400 text-3xl font-semibold mb-1">
        Search&nbsp;Stock
      </label>

      <div className="w-full flex gap-3">
        <input
          value={query}
          onChange={(e) => {
            const val = e.target.value.toUpperCase();
            setQuery(val);
            setOpen(val.length > 0);
          }}
          onFocus={() => setOpen(query.length > 0)}
          className="w-full p-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring"
          placeholder="Type ticker – e.g. INFY"
        />

        <select
          value={horizon}
          onChange={(e) => setHorizon(e.target.value as Horizon)}
          className="min-w-36 p-4 rounded-2xl border border-gray-300 bg-white text-sm"
          aria-label="Investment horizon"
          title="Investment horizon"
        >
          <option value="SHORT">SHORT TERM</option>
          <option value="LONG">LONG TERM</option>
        </select>
      </div>

      {open && (
        <div className="absolute z-10 w-full mt-28 bg-white border rounded-xl shadow-lg max-h-60 overflow-y-auto">
          {isLoading && <div className="p-4 text-center">Loading...</div>}

          {error && (
            <div className="p-4 text-center text-red-500">
              Error loading suggestions
            </div>
          )}

          {!isLoading && !error && suggestions.length === 0 && (
            <div className="p-4 text-center text-gray-500">No matches</div>
          )}

          {!isLoading &&
            !error &&
            suggestions.map((s) => (
              <div
                key={s.instrument_key}
                onClick={() => {
                  onSelect({ ...s, horizon });
                  setQuery(s.symbol);
                  setOpen(false);
                }}
              >
                <span className="block p-4 cursor-pointer hover:bg-gray-100">
                  {s.symbol}
                </span>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
