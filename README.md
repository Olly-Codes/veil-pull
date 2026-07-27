# Veil Pull
A React-based gacha pull simulator inspired by Wuthering Waves, featuring weighted random selection, a pity system (very generous), and multiple independent banners.
<br>

Live Preview: offline

## Overview
Veil Pull simulates the gacha pull mechanics found in games like Wuthering Waves and Genshin Impact. Users can pull from three independent banners: a permanent standard banner and two limited-time event banners. Every pull is recorded to a running history as well that can be viewed if needed, I never found a use for it in the end

## Home
<img width="1920" height="967" alt="veil-pull-home" src="https://github.com/user-attachments/assets/ca45e2c5-f25b-48c4-b853-dc3577199703" />

<br>

## Pull Results
<img width="1920" height="967" alt="veil-pull-featured" src="https://github.com/user-attachments/assets/ab807672-ac84-479c-b799-24b253cf52ea" />

<br>

## Features
- Three independent banners (standard (no pictures), featured character, weapon), each backed by its own JSON data pool
- Weighted rarity distribution across 5-star, 4-star, and 3-star tiers
- Cliff-style pity system where pull rates shift sharply once a set pity threshold is reached, guaranteeing a 5-star within a fixed number of pulls
- Single and multi (x10) pull support
- Animated pull results modal with staggered card reveals by rarity
- Running pull history log

## Tech Stack
- React
- Vite

## Getting Started
### Prerequisites
- Node.js

### Installation
1. Clone the repo
```bash
git clone https://github.com/Olly-Codes/veil-pull.git
cd veil-pull
```
2. Install dependencies
```bash
npm install
```
3. Start development server
```bash
npm run dev
```

## What I learned
- Structuring weighted random selection so pity adjustments can swap rate distributions cleanly without duplicating pull logic

## Acknowledgements
- I do not own any of the assets, just wanted to build a simple gacha system to get more react practice
