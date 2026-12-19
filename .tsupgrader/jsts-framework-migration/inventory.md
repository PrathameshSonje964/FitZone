# Migration inventory

## Source

- Framework: Vite 8 with imperative TypeScript DOM rendering
- Package: `fitzone`
- Entry: `src/main.ts`
- Styling: `src/style.css`
- Public assets: `public/images/*.jpg`
- Existing behavior: public gym marketing homepage with hero, programs, schedule, trainers, pricing, testimonial and trial modal
- Public commands: `npm run dev`, `npm run build`, `npm run preview`

## Baseline evidence

- Runtime validation plan: `.tsupgrader/runtime-validation/eval-plan.json`
- Source framework remains in place until target validation passes.
- Contract changes will be recorded for framework, scripts, runtime and deployment behavior.

## Contract changes

| Contract | Source value | Target value | Why required | Alternatives considered | Validation evidence | Approval status |
|---|---|---|---|---|---|---|
| Application framework | Vite 8 + DOM TypeScript | Next.js App Router | Server routes, auth and free-tier platform modules require Next.js | Retain Vite and add Express | Target build and runtime validation | Preserved through product cutover |
| Stable commands | `dev`, `build`, `preview` | Next.js equivalents | Framework migration | Preserve script names | Final runtime validation | Approved by full migration request |
| Runtime | Host Node 22.15.0 | Node 22 minimum or Next.js requirement | Target framework compatibility | Older Node | `engines` and CI validation | To be reconciled |
