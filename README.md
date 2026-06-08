# ⚡ Gastos de Energia

Calcule quanto cada aparelho consome e estime sua conta de luz do mês. Ajuste a tarifa, veja o consumo em kWh e descubra os vilões do consumo — tudo offline, sem cadastro.

![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)

## O que faz

- **Adicione aparelhos** com potência (W), horas por dia, dias no mês e quantidade
- **Atalhos** de 16 aparelhos comuns já com a potência típica
- **Conta estimada do mês** em reais e o consumo total em kWh
- **Tarifa ajustável** (R$/kWh) pra bater com a sua região
- Lista **ordenada pelos maiores consumos**, com barra de proporção
- Editar e excluir aparelhos
- **Salva sozinho** no navegador
- 100% **responsivo** e **offline**

## Como é calculado

Para cada aparelho: `kWh/mês = (potência × horas × dias × quantidade) ÷ 1000`, e o custo é `kWh × tarifa`. É uma **estimativa** — o consumo real varia com o modelo do aparelho e os impostos da conta.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide. Sem banco e sem API — puro cálculo no navegador, com os dados no `localStorage`.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:3000`.

## Deploy

Pronto pra Vercel — importe o repositório, build padrão (`next build`), zero variáveis de ambiente.

---

Feito por [@joaomanfre3](https://github.com/joaomanfre3).
