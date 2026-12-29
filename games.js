// Every game on the site. To add one, copy an entry, change it and put it at the top.
// README.md explains the parts.
const games = [
  {
    id: 'daily-race',
    title: 'Daily Race',
    genre: 'Racing',
    added: '2026-12-28',
    picture: 'daily-race.png',
    short: 'One track a day, and everyone races the same one.',
    about: `Race through a neon city at night. There is one race a day, and the best times start over at 00:00 UTC.

Try as often as you like, only your best time counts. Hold a drift through a turn to build up a mini turbo, and save some nitrous for the straights.

You need a keyboard to play.`,
    controls: [
      ['W or ↑', 'Accelerate'],
      ['A D or ← →', 'Steer'],
      ['S or ↓', 'Brake and reverse'],
      ['Space', 'Drift'],
      ['Left Shift', 'Nitrous'],
      ['R', 'Restart'],
    ],
    play: 'https://isaac-mullen.github.io/browser_racer/',
    featured: true,
  },
];
