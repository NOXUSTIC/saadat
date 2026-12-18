# Saadat S. Rahman — Portfolio

Live: **https://saadat-five.vercel.app**

Personal portfolio covering my embedded systems, PCB design and robotics work: commercial modules built at
[BOT Engineers](https://www.botengineersbd.com/) (BOT Gyro, BOT Sense, BOT TwinDrive), the RoboTracer robot for
the All Japan Micromouse Contest, a PCB gallery and interactive 3D models.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · three.js (`@react-three/fiber`, `drei`) · EmailJS

## Editing content

All text, projects, experience, PCB designs and 3D models live in one file:
[`src/data/portfolio.ts`](src/data/portfolio.ts). Images are in `public/images/` (WebP, max 1400 px),
3D models in `public/models/` (Draco-compressed `.glb`), and the CV in `public/cv/`.

## Run locally

```sh
npm ci
npm run dev      # http://localhost:8080
npm run build    # production build in dist/
```
