# Angular Iframe Demo

This project is a simple Angular 21 demo that shows how to embed external websites inside an application using iframes.

## What this demo does

The app displays two embedded pages:

- A Wikipedia page embedded directly in an iframe
- A Microsoft website loaded through Angular's `DomSanitizer` for a trusted resource URL

## Features

- Demonstrates iframe embedding in Angular
- Uses a standalone component structure
- Shows how to safely trust an external URL before rendering it

## Tech stack

- Angular 21
- TypeScript
- HTML/CSS
- Angular CLI

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm start
   ```

3. Open your browser at:

   ```text
   http://localhost:4200/
   ```

## Project structure

- `src/app/iframe-demo/iframe-demo.ts` - component logic and iframe URL sanitization
- `src/app/iframe-demo/iframe-demo.html` - iframe markup
- `src/app/iframe-demo/iframe-demo.css` - component styling

## Notes

Some websites block being displayed inside iframes due to security policies such as `X-Frame-Options` or CSP headers. If a page does not load, the target site may be preventing iframe embedding.

## Build for production

```bash
npm run build
```
