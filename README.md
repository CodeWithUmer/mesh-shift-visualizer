# Mesh Circular Shift Visualizer

A React + Vite application that visualizes row-major circular shift on a 2D toroidal mesh.

## Overview

This project simulates nearest-neighbor communication in a mesh topology and shows how a global circular shift (`q`) can be composed from local row and column exchanges.

## Key Features

- Interactive inputs for `p` and `q`
- Validation for mesh size (`p` must be a positive perfect square)
- Stage-by-stage simulation:
  - Initial layout
  - Horizontal (row) shift phase
  - Vertical (column) shift phase
- Play/pause and manual stage navigation
- Complexity summary and correctness verification checks

## Tech Stack

- React 18
- Vite 4
- Plain CSS (responsive layout)

## Project Structure

```text
src/
  components/
    ControlPanel.jsx
    MeshGrid.jsx
    ComplexityPanel.jsx
  utils/
    shiftLogic.js
  App.jsx
  App.css
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build production bundle:

```bash
npm run build
```

## Example Input

- `p = 16`
- `q = 5`
- Effective topology: `4 x 4` toroidal mesh

## Verification Logic

The final arrangement is validated with:

- Permutation check (all values remain unique and preserved)
- Index mapping check (`final[i] === (i - q') mod p`)

where `q'` is normalized shift value: `((q % p) + p) % p`.

## Deployment

Deploy to Vercel or Netlify using the generated `dist/` folder.

## License

MIT (see [LICENSE](./LICENSE))
