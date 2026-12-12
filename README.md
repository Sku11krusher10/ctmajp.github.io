# ctmajp — Neon Arcade

A responsive browser-game portal ready for GitHub Pages.

## Publish with GitHub Pages
1. Create a public repository named `YOUR-USERNAME.github.io`.
2. Extract this ZIP.
3. Upload the **contents** of this folder (including `index.html`, `style.css`, `script.js`, and `games/`) to the repository root.
4. In GitHub, open **Settings → Pages**.
5. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
6. Visit `https://YOUR-USERNAME.github.io`.

## Included games
- Neon Dodge — original keyboard/touch arcade game.
- Memory Flip — original matching puzzle.
- Neon Tennis — original paddle tennis game.

These three games are included as local files and work without third-party embeds.

## Adding more games
Edit `script.js` and add an entry to the `games` array. For a game you created or are authorized to distribute, use:
```js
{
  id: "my-game",
  name: "My Game",
  category: "Arcade",
  description: "A short description.",
  art: "art-dodge",
  symbol: "✦",
  file: "games/my-game.html",
  type: "local"
}
```
For an officially provided embed URL, use its exact embed URL as `file` and `type: "embed"`; the current launcher loads the `file` in an iframe. Only embed games when the developer or distributor permits it.

## Notes
- GitHub Pages hosts static files; it does not run a backend or database.
- The search and category filters work locally in the browser.
- Google Fonts are optional; the site falls back to system fonts if unavailable.
