# Bhashani Restaurant

Frontend-only Next.js restaurant experience for Bhashani Pakwan Center in Orangi Town, Karachi.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

The site uses GSAP/ScrollTrigger, Lenis, and Framer Motion for the reference motion language. Cart state is client-side only and sends completed orders to WhatsApp. There is no backend, database, API route, authentication, or admin surface.

## Images

Food frames resolve to matching files in `public/images/`. The gallery uses the available dish photos and numbered item images. When a semantic menu image is unavailable, the supplied branded placeholder is shown.

## Build

```powershell
npm run lint
npm run build
```
