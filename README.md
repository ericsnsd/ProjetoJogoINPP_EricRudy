# Pantanal Sonoro

> Jogo educativo digital de **memória sonora** sobre desenvolvido como protótipo para o processo seletivo de bolsista no Perfil 2 (Desenvolvimento de Aplicações Interativas / Jogos Educativos).

**Autor:** Eric Vinicius Rudy de Lima 

---

##  Sobre o jogo

**Pantanal Sonoro** é uma releitura do clássico *Genius / Simon*. O jogador escuta uma sequência crescente de sons de animais do Pantanal e precisa repetir a sequência clicando nas cartas correspondentes. Cada acerto da sequência completa vale 1 ponto e adiciona um novo som à próxima rodada,testando memória auditiva e a associação entre som e espécie.

### Por que essa mecânica?

O e-mail do briefing pedia "memória sonora" e "associação entre som e animal". Optei pela mecânica Genius em vez do jogo da memória clássico de pares por três razões:

1. **Foco na audição** 
2. **Educa de forma ativa** 
3. **Escala bem a dificuldade** 

---

##  Animais incluídos

12 espécies emblemáticas do bioma, distribuídas em 3 categorias:

- **Mamíferos:** onça-pintada, capivara, anta, lobo-guará
- **Aves:** tuiuiú, arara-azul, tucano-toco, seriema
- **Répteis e Anfíbios:** jacaré-do-Pantanal, sucuri, sapo-cururu, rã-pimenta

Ao final da partida, aparece uma curiosidade sobre cada animal.

---

##  Funcionalidades

### Obrigatórias 

- Cartas com animais
- Reprodução de sons ao interagir com elementos
- Associação correta entre som e animal (núcleo da mecânica)
- Sistema de pontuação (+1 ponto por sequência completada)

### Diferenciais implementados

- **Feedback visual de acerto/erro** — anéis verde/vermelho, animação de shake no erro
- **Interface responsiva** — design mobile-first, testado em totens / tablets / desktop
- **Níveis de dificuldade** — Fácil (6 cartas), Médio (9), Difícil (12, sem dica visual)
- **Temporizador** — cronômetro visível durante a partida e no resumo final
- **Curiosidades sobre os animais** — exibidas na tela de fim de partida
- **UX/UI cuidada** — tipografia editorial (Fraunces) + Press Start 2P para elementos retrô-game, paleta cromática inspirada no Pantanal, ondas sonoras animadas
- **Recorde local** — salvo em `localStorage`, exibido na tela inicial
- **Cap de 4s no áudio** — sons de animais limitados a 4 segundos

---

##  Tecnologias

| Tech | Função |
|---|---|
| **React 18** | UI declarativa baseada em componentes |
| **Vite** | Bundler e dev server modernos |
| **Tailwind CSS** | Sistema de design utilitário com tokens customizados |
| **Framer Motion** | Animações declarativas e transições entre telas |
| **Web Audio API** | Síntese de sons (rede de segurança) |
| **localStorage** | Persistência de configurações e recordes |

---

##  Como executar

### Pré-requisitos

- **Node.js** 18 ou superior
- **npm** (vem com Node)

### Passos

```bash
# 1. Entrar na pasta do projeto
cd pantanal-sonoro

# 2. Instalar dependências
npm install

# 3. Rodar em modo desenvolvimento
npm run dev

```

---

## Arquitetura

```
src/
├── App.jsx                  # Roteamento via state machine
├── main.jsx                 # Entry point React
├── index.css                # Estilos globais, tipografia, texturas
│
├── context/
│   └── GameContext.jsx      # Estado global: tela, configurações, recorde
│
├── screens/
│   ├── MenuScreen.jsx       # Tela inicial
│   ├── GameScreen.jsx       # Núcleo do jogo
│   ├── SettingsScreen.jsx   # Seletor de dificuldade
│   ├── CreditsScreen.jsx    # Identificação do desenvolvedor
│   └── GameOverScreen.jsx   # Resultado, curiosidade, recorde
│
├── components/
│   ├── AnimalCard.jsx       # Carta com fallback emoji + estados visuais
│   └── DecorativeFrame.jsx  # Ornamento botânico SVG editorial
│
├── hooks/
│   ├── useAudio.js          # Áudio real com cap de 4s + fallback synth
│   └── useTimer.js          # Cronômetro com start/stop/reset
│
├── data/
│   └── animals.js           # Animais com curiosidades
│
└── utils/
    └── synthAudio.js        # Web Audio API: rede de segurança
```

### State machine do jogo

A `GameScreen` opera com 4 fases:

```
READY ──tap "Começar"──▶ DEMO ──┐
                                │ toca sequência (cap 4s/som)
                                ▼
                              INPUT ◀── jogador clica cartas
                                │
                ┌───────────────┴─────────────┐
                │                             │
            acertou tudo                  errou
                │                             │
                ▼                             ▼
           FEEDBACK +1pt                 FEEDBACK ✗
                │                             │
                └───── DEMO (n+1 sons)        ▼
                                          GAMEOVER
```

---

##  Decisões de design

- **Tipografia híbrida:** Fraunces (serif editorial) para títulos e copy + Press Start 2P (pixel art) para elementos "técnicos/de jogo" (contadores, labels, recorde). Combina sofisticação editorial com identidade de jogo "retrô", estética que eu pessoalmente gosto e acho que comunica bem com o público.
- **Tailwind com tokens customizados:** paleta inteira do Pantanal centralizada em `tailwind.config.js`.
- **Cap de 4s no áudio:** evita que sons longos travem o ritmo da fase de demonstração.

---


**Desenvolvido com cuidado para o processo seletivo do INPP. Muito obrigado pela oportunidade!**
