"use client";

import { motion } from "framer-motion";
import {
  type Appliance,
  formatBRL,
  formatKwh,
  monthlyCost,
  monthlyKwh,
} from "@/lib/energia";

interface ApplianceRowProps {
  appliance: Appliance;
  tariff: number;
  /** Fração do custo total (0–1), pra barra de proporção. */
  share: number;
  onClick: () => void;
}

export function ApplianceRow({ appliance, tariff, share, onClick }: ApplianceRowProps) {
  const kwh = monthlyKwh(appliance);
  const cost = monthlyCost(appliance, tariff);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -12 }}
    >
      <button
        onClick={onClick}
        className="relative w-full overflow-hidden rounded-2xl bg-white p-3 text-left shadow-sm ring-1 ring-black/5 transition hover:ring-accent/30"
      >
        {/* Barra de proporção do custo */}
        <span
          className="absolute inset-y-0 left-0 bg-amber-100"
          style={{ width: `${share * 100}%` }}
        />

        <div className="relative flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-semibold">{appliance.name}</p>
            <p className="text-xs text-ink/50">
              {appliance.power} W · {appliance.hours}h/dia
              {appliance.quantity > 1 ? ` · ${appliance.quantity}un` : ""}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="tnum font-bold">{formatBRL(cost)}</p>
            <p className="tnum text-xs text-ink/50">{formatKwh(kwh)}/mês</p>
          </div>
        </div>
      </button>
    </motion.li>
  );
}
