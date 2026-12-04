# DRINKMAXXING — Bartender: The Right Mix (AI Edition)

A faithful browser recreation of the classic Flash bar-mixing game **Bartender: The Right Mix**, rebuilt with React, TypeScript, SVG character animations, synthesized Web Audio effects, and an OpenRouter AI roast engine that remembers every drink you've ever served Miguel.

play and enjoy : https://drinkmaxxing.vercel.app/

## Features

- **21 Classic Bar Bottles + Ice & Lemon**: Full top and bottom shelves matching the classic bar layout (Vodka, Whiskey, Tequila, Gin, Cognac, Absinthe, Sambuca, Kahlúa, Champagne, Triple Sec, Cointreau, Crème de Menthe, Crème de Cacao, Calvados, Vermouth, Dark Rum, Orange/Cranberry/Lime/Passionfruit juices, and Tonic siphon).
- **Hold-to-Pour & Hold-to-Shake Controls**:
  - Pick a bottle, hold **POUR** for slow, precise pours straight into the shaker — lift your finger/mouse to pull the bottle away immediately.
  - Hold **SHAKE** to mix (release anytime, or hold past 4.6 cycles to blow up the bar).
  - Live **silhouette cup fill gauge** in the bottom-right plaque shows fill level, color blend, ice cubes, and ingredients.
- **Martini Serve & Suspicious Tasting**: Hit **SERVE** to pour into a martini glass, watch Miguel slowly scan left and right, take a sip, and suffer the consequences.
- **20 Unique Exaggerated Deaths + 4 Surviving Reactions**: Including the 16-ton anvil, angel ghost ascension, dragon fire breath, electrocution X-ray, balloon head, radioactive melt, rocket launch, UFO abduction, frog curse, grand piano crush, piranha attack, and more.
- **OpenRouter AI + Persistent Drink Memory**: Tracks your past recipes, abused bottles, and Miguel death count in `localStorage` so Miguel calls out your habits in his reviews. Works out of the box with a local fallback roaster or any free OpenRouter key.

## Getting Started

```bash
npm install
npm run dev
```

### Optional: Enable Live OpenRouter AI Commentary

1. Grab a free API key from [openrouter.ai/keys](https://openrouter.ai/keys).
2. Copy `.env.example` to `.env` and replace the placeholder:
   ```env
   VITE_OPENROUTER_API_KEY=YOUR_OPENROUTER_API_KEY_HERE
   ```
   *(Or click **Set Free OpenRouter Key** right inside the game header.)*
