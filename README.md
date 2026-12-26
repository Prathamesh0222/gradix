# Gradix

Turn plain screenshots into polished images. Design a gradient, drop in your screenshot, and export it up to 8K, all in your browser.

![The Gradix studio, with the artwork in the centre and the design controls beside it](./public/gradix_mockv2.png)

## Features

- **Gradients**: mesh, linear, radial and conic, with 2 to 8 colours
- **Mesh editing**: drag colour points on the artwork, or move them with the arrow keys
- **Grain**: a film-like texture over the background
- **Presets**: ready-made gradients to start from
- **Screenshot frame**: drop or paste an image, then set its size, corners, shadow, tilt and window bar
- **Match background**: builds matching colours from your screenshot
- **Text overlay**: font, colour, size, weight, opacity and position
- **Export**: PNG from 480p to 8K, iPhone wallpaper sizes, or copy the image or CSS
- **Autosave**: your design and screenshot stay in your browser after a refresh
- **Undo and redo**: Ctrl+Z and Ctrl+Shift+Z
- **Light, dark and system themes**

## How to use

1. Pick a preset, or make your own gradient in the **Gradient** tab.
2. Drop or paste a screenshot anywhere on the page, then style it in the **Frame** tab.
3. Add a title in the **Text** tab if you want one.
4. Choose a size, then open **Export** to download a PNG, copy the image or copy the background CSS.

## Privacy

Your screenshots are never uploaded. Images are created in your browser, and your saved design stays there too.

## Built with

Next.js, React, TypeScript, Tailwind CSS and Zustand.

## Development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To build and run the production version:

```bash
npm run build
npm start
```
