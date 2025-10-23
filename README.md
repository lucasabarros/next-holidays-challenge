# Holidays Dashboard — Next.js + TypeScript

Aplicação modular construída com **Next.js 14**, **TypeScript** e **TailwindCSS**, seguindo arquitetura por **feature** e foco em escalabilidade, reuso e clareza.  
Inclui uma API interna com cache, componentes genéricos reutilizáveis e organização profissional de pastas.

---

## Instalação e execução

### Pré-requisitos

- Node.js `>= 18`
- npm `>= 9`

### Passos para rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Rodar ambiente de desenvolvimento
npm run dev
```

A aplicação estará disponível em:

- **Interface:** [http://localhost:3000/holidays](http://localhost:3000/holidays)
- **API interna:** [http://localhost:3000/api/holidays?year=2025](http://localhost:3000/api/holidays?year=2025)

> Para alterar a porta: `npm run dev -p 4000`  
> O projeto já monta a URL da API dinamicamente, sem necessidade de ajustes manuais.

---

## Recursos principais

- **API interna** em `/api/holidays` com cache e validação.
- **Tabela genérica `<Table<T>>`** com ordenação, filtros e formatação flexível.
- **Arquitetura modular** por domínio (feature-first).
- **Constantes centralizadas** (`defaults`, `titles`, `messages`).
- **Filtros dinâmicos** e controle de estado via `useHolidaysControls`.
- **TailwindCSS** para produtividade e consistência visual.

---

## 👨‍💻 Autor

**© Lucas Barros — 2025**  
Frontend Engineer • Arquitetura modular • Next.js / React.js / TypeScript / Tailwind
