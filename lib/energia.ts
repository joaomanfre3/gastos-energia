// Tipos, presets e cálculo de consumo de energia — lógica pura, sem React.

export interface Appliance {
  id: string;
  name: string;
  /** Potência em watts. */
  power: number;
  /** Horas de uso por dia. */
  hours: number;
  /** Dias de uso no mês. */
  days: number;
  /** Quantidade de unidades iguais. */
  quantity: number;
}

export interface Preset {
  name: string;
  power: number;
  /** Horas/dia típicas (chute inicial, o usuário ajusta). */
  hours: number;
  emoji: string;
}

/** Aparelhos comuns com potência média típica, pra adicionar rápido. */
export const PRESETS: Preset[] = [
  { name: "Chuveiro elétrico", power: 5500, hours: 0.5, emoji: "🚿" },
  { name: "Ar-condicionado", power: 1400, hours: 8, emoji: "❄️" },
  { name: "Geladeira", power: 150, hours: 8, emoji: "🧊" },
  { name: "Freezer", power: 200, hours: 8, emoji: "🍨" },
  { name: "Máquina de lavar", power: 500, hours: 1, emoji: "🧺" },
  { name: "Micro-ondas", power: 1400, hours: 0.3, emoji: "🍿" },
  { name: "Forno elétrico", power: 1500, hours: 0.5, emoji: "🍕" },
  { name: "Ferro de passar", power: 1000, hours: 0.5, emoji: "👔" },
  { name: "Secador de cabelo", power: 1800, hours: 0.2, emoji: "💇" },
  { name: "Televisão", power: 100, hours: 5, emoji: "📺" },
  { name: "Computador", power: 200, hours: 5, emoji: "🖥️" },
  { name: "Notebook", power: 65, hours: 5, emoji: "💻" },
  { name: "Lâmpada LED", power: 10, hours: 5, emoji: "💡" },
  { name: "Ventilador", power: 80, hours: 8, emoji: "🌀" },
  { name: "Roteador Wi-Fi", power: 10, hours: 24, emoji: "📶" },
  { name: "Carregador de celular", power: 10, hours: 3, emoji: "🔌" },
];

/** Tarifa padrão aproximada da energia residencial no Brasil (R$/kWh). */
export const DEFAULT_TARIFF = 0.95;

/** Consumo mensal de um aparelho, em kWh. */
export function monthlyKwh(a: Appliance): number {
  return (a.power * a.hours * a.days * a.quantity) / 1000;
}

/** Custo mensal de um aparelho, em reais. */
export function monthlyCost(a: Appliance, tariff: number): number {
  return monthlyKwh(a) * tariff;
}

export interface Totals {
  kwh: number;
  cost: number;
}

export function totals(appliances: Appliance[], tariff: number): Totals {
  const kwh = appliances.reduce((sum, a) => sum + monthlyKwh(a), 0);
  return { kwh, cost: kwh * tariff };
}

/** Ordena do que mais consome (custo) pro que menos consome. */
export function sortByCost(appliances: Appliance[], tariff: number): Appliance[] {
  return [...appliances].sort((a, b) => monthlyCost(b, tariff) - monthlyCost(a, tariff));
}

const BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatBRL(value: number): string {
  return BRL.format(value);
}

/** Formata kWh com no máximo uma casa decimal. */
export function formatKwh(value: number): string {
  return `${value.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} kWh`;
}
