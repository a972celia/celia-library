<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Goodreads data
- Keep imported shelves in the existing typed data arrays, retaining Goodreads book IDs for future reconciliation; preserve enriched covers and display properties when updating matching books so import refreshes do not undo reviewed corrections.

## Cover images
- Shelves and the opened book resolve covers through `coverUrls()` in `src/data/covers.ts`, which maps each cover address in the data arrays to copies stored as assets (`src/data/coverAssets.ts`, generated from `src/assets/covers`); after adding or changing a cover, mirror it there too — Open Library is too slow to load from directly.
