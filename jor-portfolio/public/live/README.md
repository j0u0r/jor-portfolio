# live!

Each folder in here is its own standalone website. Vite copies everything in
`public/` as-is, so nothing here goes through React, Tailwind or the build.

To add a project:

1. Make a folder, e.g. `public/live/my-project/`
2. Put an `index.html` in it (plus any CSS/JS/images it needs; use relative paths like `./style.css`)
3. Restart `npm run dev` (or just push: the build picks it up)

It shows up automatically in code! → live!, with an open! button linking to
`/live/my-project/index.html`. The name shown is the page's `<title>`, or the folder name
if there isn't one.
