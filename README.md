# Bank Robbery Slot

Tela inicial interativa de um jogo caça-níquel em PixiJS, TypeScript e Vite, usando os assets fornecidos em `BANK ROBERRY SLOT`.

## Como Rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
```

Teste visual automatizado:

```bash
npm run dev
npm run test:visual
```

O teste gera screenshots em `output/web-game`.

## Arquitetura

```text
src/
├── assets/        # Manifest e loader dos assets
├── core/          # Estado, áudio e EventBus
├── scenes/        # Composição da cena principal
├── components/    # Reels, máquina, HUD, botão, popup e personagem
├── animations/    # Helpers de animação
├── ui/            # Loading screen DOM
├── utils/         # Formatadores e helpers
├── constants/     # Layout e regras de jogo
└── main.ts        # Bootstrap PixiJS/Vite
```

## Decisões Técnicas

- A cena principal não usa o preview `main scene`; o cenário vem de `BACKGROUND.psd.png`.
- Moldura, logo, botão SPIN e HUD usam PNGs transparentes recortados dos assets finais.
- A fonte `GROBOLD (1).TTF` da pasta PSD é carregada via `@font-face`.
- A área dos reels usa 5 colunas, máscara por reel e símbolos reaproveitados dos assets originais.
- O botão SPIN dispara um fluxo completo: trava input, acelera reels, para em sequência, aplica resultado e libera novamente.
- A vitória usa overlay, popup, contagem animada, pulsação de texto e moedas em `AnimatedSprite`.
- O personagem lateral usa frames selecionados para manter movimento sem empacotar toda a sequência bruta.
- O HUD usa a arte fixa enviada para Balance, Win e Bet, sem duplicar valores por cima.
- `window.render_game_to_text` existe para automação e inspeção de estado.

## Melhorias Futuras

- Empacotar sprites em atlas para reduzir chamadas e peso final.
- Adicionar paylines reais, tabela de pagamentos e RNG configurável.
- Trocar bipes WebAudio por trilha e SFX finais.
- Criar estados separados para preload, lobby e jogo principal.
- Exportar assets otimizados em WebP/AVIF quando o pipeline permitir.
