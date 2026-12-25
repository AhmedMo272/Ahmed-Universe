# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Local website dashboard

Run the site locally with `npm run dev`, then open `/#/admin` to manage events
and edit the content for each portfolio section. Each section reads from its
related file in `src/data`; the dashboard saves each section to that file
instead of a shared content file. To change a profile’s CV link, open
Career Profiles and edit that profile’s CV URL. Event entries are stored in
`src/data/events.js` and can also be managed through the dashboard.

Dashboard changes save directly to the project files. The dashboard works
locally only. Commit and push the updated project to GitHub to publish the
changes; GitHub Pages cannot write back to your computer.
