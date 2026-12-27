import { motion } from "framer-motion";
import { useState } from "react";
import { sampleLeads } from "../data";

const HEATS = [
  { name: "Hot", color: "#e23427" },
  { name: "Warm", color: "#ff9a1f" },
  { name: "Cold", color: "#1f5fa8" },
] as const;

const MOVE = { type: "spring", stiffness: 260, damping: 30 } as const;

/** Shows what the CRM does: rows from a messy sheet fly into Hot, Warm and Cold columns. */
export function LeadSorter() {
  const [sorted, setSorted] = useState(false);

  return (
    <div className="border-2 border-ink bg-white">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b-2 border-ink px-4 py-3 md:px-6">
        <p className="font-semibold" aria-live="polite">
          {sorted ? "The same leads in the CRM" : "Leads kept in a spreadsheet"}
        </p>
        <button type="button" className="btn btn-ink" onClick={() => setSorted((s) => !s)}>
          {sorted ? "Back to the spreadsheet" : "Sort the leads"}
        </button>
      </div>

      <div className="min-h-[27rem]">
        {sorted ? (
          <div className="grid gap-5 p-4 sm:grid-cols-3 md:p-6">
            {HEATS.map((heat) => (
              <div key={heat.name}>
                <h4 className="flex items-center gap-2 border-b-4 pb-2 text-lg font-bold" style={{ borderColor: heat.color }}>
                  {heat.name}
                </h4>
                <ul className="mt-3 space-y-3">
                  {sampleLeads
                    .filter((l) => l.heat === heat.name)
                    .map((l) => (
                      <motion.li key={l.id} layoutId={`lead-${l.id}`} transition={MOVE} className="bg-plastic px-4 py-3">
                        <span className="block font-bold">{l.name}</span>
                        <span className="block text-soft">{l.type}</span>
                      </motion.li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <ul>
            {sampleLeads.map((l) => (
              <motion.li
                key={l.id}
                layoutId={`lead-${l.id}`}
                transition={MOVE}
                className="grid min-h-[3.85rem] grid-cols-[1fr_1.1fr_1.5fr] items-center border-b border-[#c8d0d4] bg-white last:border-b-0 [&>span]:flex [&>span]:h-full [&>span]:items-center [&>span]:px-3 [&>span]:py-2 [&>span]:leading-tight md:[&>span]:px-6 [&>span+span]:border-l [&>span+span]:border-[#c8d0d4]"
              >
                <span>{l.name}</span>
                <span>{l.messy}</span>
                <span>{l.note}</span>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
      <p className="border-t border-[#c8d0d4] px-4 py-3 text-sm text-soft md:px-6">Made-up leads, for illustration.</p>
    </div>
  );
}
