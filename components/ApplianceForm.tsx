"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, X } from "lucide-react";
import { type Appliance, PRESETS } from "@/lib/energia";

interface ApplianceFormProps {
  open: boolean;
  editing: Appliance | null;
  onClose: () => void;
  onSave: (data: Omit<Appliance, "id">, id?: string) => void;
  onDelete: (id: string) => void;
}

const empty = { name: "", power: "", hours: "", days: "30", quantity: "1" };

/** Converte texto ("1,5") em número. */
function num(input: string): number {
  const v = parseFloat(input.replace(",", "."));
  return Number.isFinite(v) ? v : 0;
}

export function ApplianceForm({ open, editing, onClose, onSave, onDelete }: ApplianceFormProps) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (!open) return;
    setForm(
      editing
        ? {
            name: editing.name,
            power: String(editing.power),
            hours: String(editing.hours).replace(".", ","),
            days: String(editing.days),
            quantity: String(editing.quantity),
          }
        : empty,
    );
  }, [open, editing]);

  function applyPreset(name: string, power: number, hours: number) {
    setForm((f) => ({ ...f, name, power: String(power), hours: String(hours).replace(".", ",") }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || num(form.power) <= 0) return;
    onSave(
      {
        name: form.name.trim(),
        power: num(form.power),
        hours: num(form.hours),
        days: Math.min(31, Math.max(1, num(form.days) || 30)),
        quantity: Math.max(1, num(form.quantity) || 1),
      },
      editing?.id,
    );
  }

  const fieldCls =
    "w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-base outline-none transition focus:border-accent";

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          />
          <motion.form
            onSubmit={handleSubmit}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[90dvh] max-w-lg flex-col overflow-y-auto rounded-t-3xl bg-paper p-5 pb-8 shadow-2xl"
            style={{ backgroundColor: "var(--color-paper)" }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold">{editing ? "Editar aparelho" : "Novo aparelho"}</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/5 transition hover:bg-black/10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Atalhos de aparelhos comuns (só ao criar) */}
            {!editing && (
              <div className="mb-4 flex flex-wrap gap-1.5">
                {PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => applyPreset(p.name, p.power, p.hours)}
                    className="rounded-full bg-black/5 px-2.5 py-1 text-xs font-medium transition hover:bg-amber-100"
                  >
                    {p.emoji} {p.name}
                  </button>
                ))}
              </div>
            )}

            <label className="mb-3 block">
              <span className="mb-1 block text-sm font-medium text-ink/60">Aparelho</span>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ex.: Geladeira"
                maxLength={40}
                className={fieldCls}
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-ink/60">Potência (W)</span>
                <input inputMode="decimal" value={form.power} onChange={(e) => setForm({ ...form, power: e.target.value })} placeholder="150" className={`tnum ${fieldCls}`} />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-ink/60">Horas por dia</span>
                <input inputMode="decimal" value={form.hours} onChange={(e) => setForm({ ...form, hours: e.target.value })} placeholder="8" className={`tnum ${fieldCls}`} />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-ink/60">Dias por mês</span>
                <input inputMode="numeric" value={form.days} onChange={(e) => setForm({ ...form, days: e.target.value })} placeholder="30" className={`tnum ${fieldCls}`} />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-ink/60">Quantidade</span>
                <input inputMode="numeric" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="1" className={`tnum ${fieldCls}`} />
              </label>
            </div>

            <div className="mt-5 flex gap-2">
              {editing && (
                <button
                  type="button"
                  onClick={() => onDelete(editing.id)}
                  aria-label="Excluir aparelho"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500 transition hover:bg-red-100"
                >
                  <Trash2 size={18} />
                </button>
              )}
              <button
                type="submit"
                disabled={!form.name.trim() || num(form.power) <= 0}
                className="h-12 flex-1 rounded-xl text-base font-bold text-white transition hover:opacity-90 disabled:opacity-40"
                style={{ backgroundColor: "var(--color-accent)" }}
              >
                {editing ? "Salvar" : "Adicionar"}
              </button>
            </div>
          </motion.form>
        </>
      )}
    </AnimatePresence>
  );
}
