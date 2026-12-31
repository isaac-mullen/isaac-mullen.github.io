// Every game on the site. To add one, copy an entry, change it and put it at the top.
// README.md explains the parts.
const games = [
  {
    id: 'browser-racer',
    title: 'Browser Racer',
    genre: 'Racing',
    added: '2026-12-28',
    picture: 'browser-racer.png',
    short: 'Pick a track and race against the clock.',
    about: `Race through the night: in a neon city, on a mountain road along the coast or down through a snowy forest. Every track has its own music and its own leaderboard.

Try as often as you like, only your best time counts. Hold a drift through a turn to build up a mini turbo, and save some nitrous for the straights.

You need a keyboard to play.`,
    controls: [
      ['W or ↑', 'Accelerate'],
      ['A D or ← →', 'Steer'],
      ['S or ↓', 'Brake and reverse'],
      ['Space', 'Drift'],
      ['Left Shift', 'Nitrous'],
      ['R', 'Restart'],
      ['Backspace', 'Back to the tracks'],
    ],
    play: 'https://isaac-mullen.github.io/browser_racer/',
    featured: true,
  },
];
