// Builds both pages from the list in games.js.

const NEW_DAYS = 30;     // how long a game keeps its "New!" sticker
const LATEST = 20;       // games on the front page before "See all"

const main = document.querySelector('main');
const asked = new URLSearchParams(location.search);
const local = ['', 'localhost', '127.0.0.1'].includes(location.hostname);

// Makes an element. Text always goes in as plain text, never as HTML.
function make(tag, props = {}, ...inside) {
  const element = Object.assign(document.createElement(tag), props);
  element.append(...inside.filter(Boolean));
  return element;
}

const pageOf = (game) => `game.html?id=${encodeURIComponent(game.id)}`;
const genrePage = (genre) => `index.html?genre=${encodeURIComponent(genre)}`;
const dayOf = (game) => new Date(`${game.added}T00:00`);
const isNew = (game) => Date.now() - dayOf(game) < NEW_DAYS * 86400e3;
const newestFirst = (list) => [...list].sort((a, b) => dayOf(b) - dayOf(a));
const byTitle = (list) => [...list].sort((a, b) => a.title.localeCompare(b.title));

// What is wrong with an entry of the list, if anything.
function mistake(game, index, list) {
  for (const part of ['id', 'title', 'genre', 'added', 'play']) {
    if (typeof game[part] !== 'string' || !game[part]) return `"${part}" is missing`;
  }
  if (isNaN(dayOf(game))) return '"added" must be a date like 2026-12-28';
  if (!/^https:\/\//.test(game.play)) return '"play" must start with https://';
  if (list.findIndex((other) => other?.id === game.id) !== index) return `another game already has the id "${game.id}"`;
}

function picture(game) {
  const missing = () => make('span', { className: 'picture' }, game.title);
  if (!game.picture) return missing();
  const image = make('img', { className: 'picture', src: `pictures/${game.picture}`, alt: '', width: 630, height: 500 });
  image.onerror = () => image.replaceWith(missing());
  return image;
}

const sticker = (game) => isNew(game) && make('b', { className: 'sticker' }, 'New!');

function tile(game) {
  return make('li', {}, make('a', { href: pageOf(game), title: game.short ?? '' },
    picture(game), sticker(game), make('span', { className: 'name' }, game.title)));
}

function panel(title, ...inside) {
  return make('section', { className: 'panel' }, make('h2', {}, title), ...inside);
}

function gridOf(list, fill) {
  const grid = make('ul', { className: 'grid' }, ...list.map(tile));
  if (fill && list.length < 5) grid.append(make('li', { className: 'soon' }, 'More games coming soon'));
  return grid;
}

function sidebar(list) {
  const count = new Map();
  for (const { genre } of byTitle(list)) count.set(genre, (count.get(genre) ?? 0) + 1);
  const genres = [...count].sort(([a], [b]) => a.localeCompare(b));
  document.querySelector('aside').append(
    panel('Genres', make('ul', { className: 'genres' }, ...genres.map(([genre, n]) =>
      make('li', {}, make('a', { href: genrePage(genre) }, genre), make('span', {}, String(n)))))),
    panel('Newest', make('ol', { className: 'newest' }, ...newestFirst(list).slice(0, 10).map((game) =>
      make('li', {}, make('a', { href: pageOf(game) }, game.title))))),
  );
}

function frontPage(list) {
  const latest = newestFirst(list);
  const genre = asked.get('genre'), words = asked.get('q')?.trim(), show = asked.get('show');

  const results = (title, found) => {
    document.title = `${title} - thearcade`;
    main.append(panel(title, found.length ? gridOf(found) : make('p', { className: 'text' }, 'No games found. ',
      make('a', { href: 'index.html?show=all' }, 'See all games'))));
  };
  if (words) {
    document.querySelector('#search input').value = words;
    const wanted = words.toLowerCase().split(/\s+/);
    return results(`Search: ${words}`, latest.filter((game) => {
      const text = [game.title, game.genre, game.short, game.about].join(' ').toLowerCase();
      return wanted.every((word) => text.includes(word));
    }));
  }
  if (genre) return results(genre, byTitle(list.filter((game) => game.genre === genre)));
  if (show === 'all') return results('All games', byTitle(list));
  if (show === 'new') {
    const fresh = latest.filter(isNew);
    return results('New games', fresh.length ? fresh : latest.slice(0, 10));
  }

  const top = list.find((game) => game.featured) ?? latest[0];
  if (top) {
    main.append(panel('Featured game', make('div', { className: 'featured' },
      make('a', { href: pageOf(top), className: 'shot', tabIndex: -1, ariaHidden: 'true' }, picture(top), sticker(top)),
      make('div', {},
        make('h1', {}, make('a', { href: pageOf(top) }, top.title)),
        make('a', { href: genrePage(top.genre) }, top.genre),
        make('p', {}, top.short ?? ''),
        make('a', { href: pageOf(top), className: 'play' }, 'Play now')))));
  }
  const grid = panel('Latest games', gridOf(latest.slice(0, LATEST), true));
  if (latest.length > LATEST) {
    grid.append(make('p', { className: 'text' }, make('a', { href: 'index.html?show=all' }, `See all ${latest.length} games`)));
  }
  main.append(grid);
}

function gamePage(list) {
  const game = list.find(({ id }) => id === asked.get('id'));
  if (!game) {
    main.append(panel('Game not found', make('p', { className: 'text' }, 'There is no game here. ',
      make('a', { href: 'index.html?show=all' }, 'See all games'))));
    return;
  }
  document.title = `${game.title} - thearcade`;

  const away = { href: game.play, target: '_blank', rel: 'noopener' };
  const place = /(^|\.)itch\.io$/.test(new URL(game.play).hostname) ? 'Opens on itch.io in a new tab' : 'Opens in a new tab';
  const facts = make('dl', { className: 'facts' },
    make('dt', {}, 'Genre'), make('dd', {}, make('a', { href: genrePage(game.genre) }, game.genre)),
    make('dt', {}, 'Added'), make('dd', {}, dayOf(game).toLocaleDateString('en', { dateStyle: 'long' })));
  const about = (game.about ?? game.short ?? '').split(/\n\s*\n/).map((text) => make('p', {}, text));

  main.append(
    make('p', { className: 'trail' }, make('a', { href: 'index.html' }, 'Home'), ' » ',
      make('a', { href: genrePage(game.genre) }, game.genre), ' » ', game.title),
    make('section', { className: 'panel' }, make('h1', {}, game.title),
      // A game that can run inside this page would take the picture's place here.
      make('div', { className: 'stage' },
        make('a', { ...away, className: 'shot', tabIndex: -1, ariaHidden: 'true' }, picture(game)),
        make('a', { ...away, className: 'play' }, 'Play now'),
        make('small', {}, place))),
    make('div', { className: 'pair' },
      panel('About', make('div', { className: 'text' }, ...about, facts)),
      game.controls?.length && panel('Controls', make('dl', { className: 'controls' },
        ...game.controls.flatMap(([key, action]) => [make('dt', {}, key), make('dd', {}, action)])))),
  );

  const others = newestFirst(list).filter((other) => other !== game)
    .sort((a, b) => (b.genre === game.genre) - (a.genre === game.genre));
  if (others.length) main.append(panel('More games', gridOf(others.slice(0, 5))));
}

function start() {
  // A mistake such as a missing comma keeps games.js from running at all.
  if (typeof games === 'undefined' || !Array.isArray(games)) {
    main.append(make('p', { className: 'notice' }, 'The list of games could not be read. If you just changed games.js, look for a missing comma, quote or bracket.'));
    return;
  }
  const good = [];
  games.forEach((game, index) => {
    const wrong = game ? mistake(game, index, games) : 'the entry is empty';
    if (!wrong) return good.push(game);
    // Visitors just don't see the game. On your own computer the page says why.
    const text = `Entry ${index + 1} in games.js (${game?.title ?? 'no title'}) is left out: ${wrong}.`;
    console.warn(text);
    if (local) main.append(make('p', { className: 'notice' }, text));
  });

  sidebar(good);
  (document.body.id === 'game' ? gamePage : frontPage)(good);

  // Somewhere else each time the page is shown, also after the Back button.
  addEventListener('pageshow', () => {
    const elsewhere = good.filter(({ id }) => document.body.id !== 'game' || id !== asked.get('id'));
    const choice = elsewhere.length ? elsewhere : good;
    if (choice.length) document.querySelector('#random').href = pageOf(choice[Math.floor(Math.random() * choice.length)]);
  });
}
start();
