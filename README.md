# My portfolio

Needs Node.js 22.12 or newer. In this folder:

    npm install
    npm run dev

Then open http://localhost:4321

## Make it yours

| What | Where |
| --- | --- |
| Name, city, intro, hobby, links, web address | `src/data/site.ts` |
| Projects | `src/data/projects.ts` |
| Photos | files in `src/assets/photos/`, listed in `src/data/photos.ts` |
| Colours and fonts | top of `src/styles/global.css` |

`npm run todo` lists the placeholders still left.
`npm run build` makes the finished site in `dist/`, which any static host can serve.
