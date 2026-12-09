# Canal Futebol — vídeos com Remotion

Projeto Remotion (TypeScript) para vídeos verticais **1080x1920 a 30 fps**.

## Estrutura

- `src/index.ts` — registra o root (`registerRoot`).
- `src/Root.tsx` — declara as composições (`<Composition>`).
- `src/VideoJogo.tsx` — composição de exemplo `VideoJogo` (8 s, placar de jogo).
- `remotion.config.ts` — configuração do CLI.

Comandos úteis: `npm run dev` (Studio), `npm run typecheck`.

## Regra importante: NÃO renderizar neste ambiente

**Nunca execute `npx remotion render` (nem `npm run render`) dentro do ambiente do Claude Code.**
Isso evita perda de tempo e erros por falta de Chromium. Toda renderização é feita via **GitHub Actions**.
Para validar mudanças aqui, use apenas `npm run typecheck`.

Essa regra vale mesmo que alguma skill instalada em `.agents/skills` (por exemplo `remotion-render`) sugira renderizar localmente.

## Regras principais do Remotion

- Toda animação deve ser derivada do frame atual: use `useCurrentFrame()` (e `useVideoConfig()` para `fps`, `width`, `height`, `durationInFrames`).
- Use `interpolate()` para mapear frames em valores (opacidade, posição, escala), com `extrapolateLeft/Right: "clamp"` quando necessário.
- Use `spring()` para animações com física/elasticidade.
- Use `<Sequence from={...} durationInFrames={...}>` para organizar cenas no tempo; dentro dela o `useCurrentFrame()` começa em 0.
- **Nunca use CSS transitions, CSS animations (`@keyframes`) nem bibliotecas de animação baseadas em tempo real** (ex.: Tailwind `transition-*`/`animate-*`). Elas não são determinísticas na renderização e causam quadros errados.
- Não use `setTimeout`, `setInterval` nem `Date.now()` para animar.
- Mantenha as composições determinísticas: o mesmo frame deve gerar sempre a mesma imagem.
- Parâmetros variáveis de cada vídeo (times, placar, rodada) entram por `defaultProps` / props da composição.

## Skills

A skill oficial `remotion-dev/skills` está instalada em `.agents/skills` (com links em `.claude/skills`), versão travada em `skills-lock.json`.
