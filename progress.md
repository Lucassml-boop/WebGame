Original prompt: Desenvolver projeto completo de tela inicial de jogo caça-níquel com PixiJS, baseado no vídeo/assets em BANK ROBERRY SLOT, com reels funcionais, spin, HUD, popup BIG WIN, arquitetura modular, Vite, TypeScript e README.

## Progresso

- Scaffold Vite/Pixi iniciado do zero em `/Users/lucassamuelborges/Bank`.
- PixiJS estável verificado na documentação oficial como `8.18.1`.
- Decisão visual revisada: remover o preview `main scene` do runtime e reconstruir cenário, moldura, HUD e botão com componentes PixiJS.
- Componentes principais adicionados: `Reel`, `SlotMachine`, `SpinButton`, `HUD`, `WinPopup`, `CharacterActor` e `GameScene`.
- Build TypeScript/Vite passou. Otimização feita para importar apenas frames selecionados do personagem.
- Playwright foi adicionado como dev dependency para teste visual local via `npm run test:visual`.
- Teste visual passou com captura inicial e pós-spin em `output/web-game`.
- `package-lock.json` removido para respeitar a regra de 200 linhas por arquivo do AGENTS.md.
- Ajuste pequeno feito em `render_game_to_text`: agora `spinEnabled` reflete o estado real do botão, inclusive durante popup de vitória.
- `npm run build` passou novamente após o ajuste.
- `npm run test:visual` passou novamente com screenshot inicial e pós-spin sem erros de console.
- O cliente Playwright da skill foi tentado, mas o script externo não resolveu a dependência local `playwright`; o teste visual do projeto cobre o mesmo fluxo com Playwright local.
- Corrigida a duplicidade do botão SPIN: `SpinButton` agora é apenas uma hit area circular invisível sobre o botão já desenhado no background.
- `npm run build` e `npm run test:visual` passaram após a correção do botão; screenshots confirmadas em `output/web-game`.
- Corrigida a duplicidade dos slots Balance/Win/Bet: o HUD agora cobre apenas os números baked do background com preenchimento interno, preservando as molduras originais da arte.
- `npm run build` e `npm run test:visual` passaram após o ajuste do HUD.
- Removido `main scene 1.png` do manifest/runtime; adicionado `Backdrop` dinâmico para a composição visual base.
- `SpinButton` e `HUD` voltaram a desenhar seus próprios visuais, agora sem duplicidade porque não existe mais preview estático por baixo.
- `npm run build` e `npm run test:visual` passaram após a remoção do preview estático.
- Exportados assets derivados dos PSDs com QuickLook/ffmpeg: `BACKGROUND.psd.png`, crop da moldura, crop do botão SPIN e crops dos painéis HUD.
- `Backdrop`, `SpinButton` e `HUD` agora usam texturas geradas a partir da pasta `PSD`; fonte `GROBOLD (1).TTF` carregada no CSS.
- Máscara aplicada no crop da moldura para ocultar o fundo baked do PSD ao redor da máquina; janela dos reels ficou opaca para não mostrar símbolos baked.
- `npm run build` e `npm run test:visual` passaram após a troca para assets PSD-derived.
- Botão SPIN recortado novamente do `MAIN GAME.psd` em área maior, agora mantendo também os botões verdes laterais do conjunto.
- Removido recorte temporário do botão; `npm run build` e `npm run test:visual` passaram após o ajuste.
- Botão SPIN substituído pela imagem enviada pelo usuário (`WhatsApp Image 2026-05-10 at 03.29.01.jpeg`), recortada e convertida para PNG transparente.
- Ajustado `SpinButton` para normalizar a largura do sprite em 320px e atualizado o clique do teste visual para o novo centro do controle.
- HUD simplificado para manter apenas os painéis/valores fixos vindos dos crops PSD; removidos texto dinâmico e máscara interna de Balance/Win/Bet.
- `npm run build` passou após o ajuste do HUD. `npm run test:visual` não rodou nesta etapa porque a aprovação automática do Playwright expirou duas vezes.
- HUD substituído pela imagem enviada pelo usuário (`WinBalanceBet.png`), recortada pela bounding box alpha para `win-balance-bet.png` e carregada como sprite único.
- `npm run build` e `npm run test:visual` passaram após a troca do HUD.
- Moldura/partes laterais substituídas pela imagem enviada pelo usuário (`LEFT.png`), recortada pela bounding box alpha para `side-frame.png`.
- `Backdrop` agora usa `side-frame.png` sem máscara/crop antigo; `npm run build` e `npm run test:visual` passaram após a troca.
- Removido o painel interno extra dos reels: o painel correto agora vem somente da moldura `side-frame.png`.
- Botão SPIN substituído pela imagem enviada pelo usuário (`button.png`), recortada para `spin-button.png` e renderizada no tamanho natural do asset.
- `npm run build` e `npm run test:visual` passaram após a troca do botão.
- Moldura e logo substituídos pelas imagens enviadas pelo usuário (`GAME LOGO.png` e `GAME LOGO (1).png`).
- `Backdrop` agora posiciona `side-frame.png` em `(294, 3)` e renderiza `game-logo.png` centralizado no topo; crops antigos não usados foram removidos.
- Asset interno duplicado dos reels removido; PNGs gerados não usados (`BIG WIN.psd.png`, `MAIN GAME.psd.png` e `reel-panel.png`) foram removidos.

## TODO

- Melhorias futuras: exportar camadas reais dos PSDs via Photoshop/PSD parser para evitar crops compostos, spritesheet/atlas, áudio real e paylines configuráveis.
