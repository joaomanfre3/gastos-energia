"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Plus, Zap } from "lucide-react";
import {
  type Appliance,
  DEFAULT_TARIFF,
  formatBRL,
  formatKwh,
  monthlyCost,
  sortByCost,
  totals,
} from "@/lib/energia";
import { ApplianceForm } from "@/components/ApplianceForm";
import { ApplianceRow } from "@/components/ApplianceRow";

const STORAGE_KEY = "gastos-energia:v1";

interface Persisted {
  appliances: Appliance[];
  tariff: number;
}

export default function Home() {
  const [appliances, setAppliances] = useState<Appliance[]>([]);
  const [tariff, setTariff] = useState(DEFAULT_TARIFF);
  const [hydrated, setHydrated] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Appliance | null>(null);

  // Carrega aparelhos + tarifa.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data: Persisted = JSON.parse(raw);
        setAppliances(data.appliances ?? []);
        setTariff(data.tariff ?? DEFAULT_TARIFF);
      }
    } catch {
      /* localStorage indisponível */
    }
    setHydrated(true);
  }, []);

  // Persiste.
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ appliances, tariff }));
    } catch {
      /* ignora */
    }
  }, [appliances, tariff, hydrated]);

  const sorted = useMemo(() => sortByCost(appliances, tariff), [appliances, tariff]);
  const { kwh, cost } = useMemo(() => totals(appliances, tariff), [appliances, tariff]);
  const maxCost = sorted.length ? monthlyCost(sorted[0], tariff) : 0;

  function openNew() {
    setEditing(null);
    setFormOpen(true);
  }

  function saveAppliance(data: Omit<Appliance, "id">, id?: string) {
    setAppliances((prev) =>
      id
        ? prev.map((a) => (a.id === id ? { ...data, id } : a))
        : [...prev, { ...data, id: crypto.randomUUID() }],
    );
    setFormOpen(false);
  }

  function deleteAppliance(id: string) {
    setAppliances((prev) => prev.filter((a) => a.id !== id));
    setFormOpen(false);
  }

  if (!hydrated) return null;

  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col gap-5 px-4 py-8 pb-28">
      <header className="flex items-center gap-2 px-1">
        <Zap size={26} style={{ color: "var(--color-accent)" }} />
        <h1 className="text-2xl font-extrabold tracking-tight">Gastos de Energia</h1>
      </header>

      {/* Conta estimada */}
      <section className="rounded-3xl bg-gradient-to-br from-amber-500 to-orange-500 p-6 text-white shadow-lg">
        <p className="text-sm font-medium text-white/80">Conta estimada do mês</p>
        <p className="tnum mt-1 text-4xl font-extrabold">{formatBRL(cost)}</p>
        <p className="mt-1 text-white/85">{formatKwh(kwh)} no mês</p>

        {/* Tarifa editável */}
        <label className="mt-4 flex items-center justify-between rounded-xl bg-white/15 px-4 py-2.5 backdrop-blur-sm">
          <span className="text-sm font-medium">Tarifa (R$/kWh)</span>
          <input
            inputMode="decimal"
            value={String(tariff).replace(".", ",")}
            onChange={(e) => {
              const v = parseFloat(e.target.value.replace(",", "."));
              setTariff(Number.isFinite(v) ? v : 0);
            }}
            className="tnum w-20 bg-transparent text-right text-lg font-bold outline-none"
          />
        </label>
      </section>

      {/* Lista de aparelhos */}
      {sorted.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-12 text-center text-ink/40">
          <Zap size={30} strokeWidth={1.5} />
          <p className="text-sm">Adicione seus aparelhos pra estimar a conta de luz.</p>
        </div>
      ) : (
        <section>
          <h2 className="mb-2 px-1 text-sm font-semibold uppercase tracking-wider text-ink/40">
            {sorted.length} {sorted.length === 1 ? "aparelho" : "aparelhos"} · maiores consumos
          </h2>
          <ul className="flex flex-col gap-2">
            <AnimatePresence initial={false}>
              {sorted.map((appliance) => (
                <ApplianceRow
                  key={appliance.id}
                  appliance={appliance}
                  tariff={tariff}
                  share={maxCost > 0 ? monthlyCost(appliance, tariff) / maxCost : 0}
                  onClick={() => {
                    setEditing(appliance);
                    setFormOpen(true);
                  }}
                />
              ))}
            </AnimatePresence>
          </ul>
        </section>
      )}

      {/* Botão flutuante */}
      <button
        onClick={openNew}
        aria-label="Adicionar aparelho"
        className="fixed bottom-6 left-1/2 z-30 flex h-14 -translate-x-1/2 items-center gap-2 rounded-full px-6 font-bold text-white shadow-xl shadow-amber-600/25 transition active:scale-95"
        style={{ backgroundColor: "var(--color-accent)" }}
      >
        <Plus size={20} /> Aparelho
      </button>

      <ApplianceForm
        open={formOpen}
        editing={editing}
        onClose={() => setFormOpen(false)}
        onSave={saveAppliance}
        onDelete={deleteAppliance}
      />

      <footer className="text-center text-xs text-ink/30">
        Estimativa baseada na potência e no uso informados. Valores reais variam.
      </footer>
    </main>
  );
}
