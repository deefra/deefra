# Portfolio

Static Astro site. Design spec in `design/`.

```sh
npm run dev      # localhost:4321
npm run build    # output in dist/
```

## Filling it in


| What | Where |
|---|---|
| name, email, links, accent colour, form endpoint | `src/site.ts` |
| projects | `src/content/projects/*.md` |

`date` sets the order (newest first). Placeholder entries carry a made-up date plus a
`dateLabel` that is shown instead; delete the label when you set a real date.

The playground page is a "coming soon" stub in `src/pages/playground/index.astro`.
