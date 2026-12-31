# thearcade

One page for all my browser games: <https://isaac-mullen.github.io/>

It is plain HTML, CSS and JavaScript on GitHub Pages. Nothing needs to be built or installed.

## Add a game

1. Put a picture in `pictures/`. 630 × 500 is best, the size of an itch.io cover.
2. Open `games.js`, copy an entry, put it at the top and change it.
3. Open `index.html` in a browser to check it. If an entry has a mistake, the page says which.
4. Commit and push to `main`. The site updates by itself after a minute or so.

| Part | What it is |
|---|---|
| `id` | The name in the address, such as `browser-racer`. It must be different for every game and is best never changed. |
| `title` | The name of the game |
| `genre` | Any word. A new one gets its own line in the sidebar. |
| `added` | The date, as `2026-12-28`. It decides the order, and a game is marked "New!" for 30 days. |
| `play` | Where the game is, such as its itch.io page. It must start with `https://`. |
| `picture` | The file in `pictures/`. Without one, the title is shown instead. |
| `short` | One line for the front page |
| `about` | The description. An empty line starts a new paragraph. |
| `controls` | Pairs of a key and what it does |
| `featured` | `true` for the big game on the front page. If no game has it, the newest one is shown. |

The first five are needed, the others can be left out. If a text contains an apostrophe,
put the text in `"double quotes"` or in `` `backticks` ``.

## Files

| File | What it does |
|---|---|
| `games.js` | The list of games |
| `site.js` | Builds both pages from the list |
| `index.html`, `game.html` | The front page and the page of one game |
| `style.css`, `logo.svg`, `icon.png` | The look |

The site uses no cookies and stores nothing. It shares its address, and so its browser
storage, with games such as <https://isaac-mullen.github.io/browser_racer/>, so it should
never clear that storage.
