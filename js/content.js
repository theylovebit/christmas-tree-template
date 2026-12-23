'use strict';
/* Everything you may want to edit: names, texts, coupons, watch list, ornaments. Start here. */

// ============ EDIT ME ============
const TO_NAME = '[Name]'; // who the site is for. Shown on the tree, the envelope and the snack box.
const FROM_NAME = '[Your name]'; // who made it. Shown on the buttons that send you something.
const SPOTIFY_PLAYLIST_ID = ''; // the part after /playlist/ in a Spotify link. Empty = "being made".
const LETTER_TITLE = 'Dear ' + TO_NAME + ',';
const LETTER = [
  'This is the first paragraph of your letter. Say hello and wish them a merry Christmas.',
  'This is the second paragraph. Write about a memory, or something you want to thank them for.',
  'This is the last paragraph. Tell them to open the other presents too.',
];
const SIGNED = '— ' + FROM_NAME;
const LETTER_PHOTO = ''; // optional photo on the letter, e.g. 'photo.jpg' (put the file next to index.html)
const LETTER_CAPTION = '';
// Coupons: [title, short line on the front, emoji, id, details on the back (one bullet each)].
// Keep the id the same if you only reword one: "used" is saved under it.
const COUPONS = [
  ['Coupon one', 'A short line about it', '🎁', 'one', ['What they get', 'How they can use it', 'Any rules or limits']],
  ['Movie night', 'They choose the movie', '🍿', 'movie', ['First detail', 'Second detail', 'Third detail']],
  ['Home-cooked meal', 'Any dish they like', '🍝', 'meal', ['First detail', 'Second detail', 'Third detail']],
  ['Game night', 'They pick the game', '🎲', 'game', ['First detail', 'Second detail', 'Third detail']],
  ['A day out', 'They plan the day', '🗺️', 'day', ['First detail', 'Second detail', 'Third detail']],
  ['One favour', 'For whenever they need it', '⭐', 'favour', ['First detail', 'Second detail', 'Third detail']],
];
// shown when a plain bauble is tapped
const ORNAMENT_MSGS = [
  'Merry Christmas ✨',
  'Tap another one 🎄',
  'Did you find every present?',
  '🎶 Have you tried the record player?',
];
const PLAYLIST_COVER = ''; // optional picture address, only used if Spotify does not answer with the current cover
const ALBUM_COVER = ''; // optional album picture, e.g. 'cover.jpg'. Empty = drawn placeholder cover
// "Open when" envelopes: [open when you..., emoji, text]. \n starts a new line.
const OPEN_WHEN = [
  ["can't sleep", '🌙', 'Write a calm note for a sleepless night here.\nThis is the second line.'],
  ['had a bad day', '🌧️', 'Write something comforting here.\nThis is the second line.'],
  ['finish a book', '📚', 'Ask what they thought of it here.\nThis is the second line.'],
  ['need a laugh', '😂', 'Write your best joke here.\nThis is the second line.'],
  ['want to celebrate', '🎉', 'Write your congratulations here.\nThis is the second line.'],
  ['miss home', '🏡', 'Write something warm here.\nThis is the second line.'],
];
// The two places for "Under the same moon" (name, time zone, latitude, longitude).
// The globe is turned towards Europe and Africa. For other places, change lat0 and lon0 in js/moon.js.
const PLACE_A = { name: 'Paris', tz: 'Europe/Paris', lat: 48.86, lon: 2.35 },
  PLACE_B = { name: 'Accra', tz: 'Africa/Accra', lat: 5.6, lon: -0.19 };
// Watch list. Each title needs its own short id (never change an id later: the progress is saved under it).
//  type 'movie'  -> min: length in minutes
//  type 'saga'   -> parts: [['Film name', minutes], ...]   done: films already watched, counting from 0
//  type 'series' -> ep: usual episode length, seasons: [['Name', number of episodes, optional length], ...]
//                   done: how many episodes are watched in each season: [7] = 7 episodes of the first season
//                   (the optional length can also be a list with the minutes of every episode)
const WATCHLIST = [
  { id: 'movie1', type: 'movie', t: 'Example movie', u: 'Comedy', e: '🎬', note: 'Why you picked it.', min: 100 },
  {
    id: 'saga1',
    type: 'saga',
    t: 'Example trilogy',
    u: 'Fantasy',
    e: '🐉',
    note: 'Why you picked it.',
    parts: [
      ['Part one', 120],
      ['Part two', 125],
      ['Part three', 130],
    ],
  },
  {
    id: 'series1',
    type: 'series',
    t: 'Example series',
    u: 'Mystery',
    e: '🔎',
    note: 'Why you picked it.',
    ep: 45,
    seasons: [
      ['Season 1', 8],
      ['Season 2', 10],
    ],
  },
  {
    id: 'series2',
    type: 'series',
    t: 'Example cartoon',
    u: 'Animation',
    e: '🎨',
    note: 'Why you picked it.',
    ep: 25,
    seasons: [['Season 1', 12]],
  },
];
const SNACKS = [
  {
    id: 'bears',
    name: 'Gummy bears',
    emoji: '🐻',
    kind: 'slice',
    how: 'Slice 15 gummy bears in 35 seconds',
    hint: 'Swipe across the bears to slice them. Do not touch the broccoli!',
    goal: 15,
    time: 35,
  },
  {
    id: 'cola',
    name: 'Coca-Cola',
    emoji: '🥤',
    kind: 'fly',
    how: 'Fly the can through 10 candy cane gates',
    hint: 'Tap to jump. Do not touch the canes or the snow!',
    goal: 10,
  },
  {
    id: 'cake',
    name: 'Homemade cake',
    emoji: '🎂',
    kind: 'bake',
    how: 'Bake, stack and decorate your own cake',
    hint: 'Five little steps, from the ingredients to the icing.',
    goal: 5,
  },
  {
    id: 'choc',
    name: 'My own chocolate',
    emoji: '🍫',
    kind: 'choco',
    how: 'Make a chocolate bar exactly how you like it',
    hint: 'Choose the chocolate, the filling, the add-ons and the wrapper.',
    goal: 5,
  },
  {
    id: 'ferrero',
    name: 'Ferrero & Raffaello',
    emoji: '🌰',
    kind: 'merge',
    how: 'Merge the treats into one giant golden Ferrero',
    hint: 'Drop them in the box. Two of the same turn into the next one!',
    goal: 5,
  },
];
// Picture ornaments: file in /ornaments (svg, png, webp or jpg), 'o' = round bauble with a gold rim or 's' = its own shape,
// x from the trunk, y, size, message when tapped. Add your own pictures to /ornaments and change the file name here.
const PICS = [
  ['snowflake.svg', 'o', 0, 150, 32, 'Snowflake: write your own message here'],
  ['santa-hat.svg', 'o', 25, 205, 34, 'Santa hat: write your own message here'],
  ['bell.svg', 'o', -25, 203, 34, 'Bell: write your own message here'],
  ['candy-cane.svg', 's', -52, 262, 36, 'Candy cane: write your own message here'],
  ['star.svg', 'o', 0, 266, 34, 'Star: write your own message here'],
  ['mitten.svg', 's', 52, 262, 38, 'Mitten: write your own message here'],
  ['gingerbread.svg', 's', -80, 322, 38, 'Gingerbread: write your own message here'],
  ['stocking.svg', 's', -27, 326, 38, 'Stocking: write your own message here'],
  ['holly.svg', 's', 27, 326, 38, 'Holly: write your own message here'],
  ['gift.svg', 's', 80, 322, 38, 'Gift: write your own message here'],
  ['pinecone.svg', 's', -108, 384, 38, 'Pinecone: write your own message here'],
  ['acorn.svg', 's', -55, 389, 38, 'Acorn: write your own message here'],
  ['bauble-stripes.svg', 'o', 0, 391, 42, 'Bauble stripes: write your own message here'],
  ['robin.svg', 's', 55, 389, 46, 'Robin: write your own message here'],
  ['lantern.svg', 's', 108, 378, 40, 'Lantern: write your own message here'],
  ['candle.svg', 's', -134, 446, 42, 'Candle: write your own message here'],
  ['snowman.svg', 's', -68, 453, 46, 'Snowman: write your own message here'],
  ['bauble-dots.svg', 'o', 0, 456, 44, 'Bauble dots: write your own message here'],
  ['bauble-zigzag.svg', 'o', 68, 453, 44, 'Bauble zigzag: write your own message here'],
  ['icicle.svg', 's', 134, 447, 44, 'Icicle: write your own message here'],
  ['drum.svg', 's', -147, 511, 42, 'Drum: write your own message here'],
  ['cookie.svg', 's', -98, 515, 42, 'Cookie: write your own message here'],
  ['wreath.svg', 's', -49, 518, 44, 'Wreath: write your own message here'],
  ['tree.svg', 's', 0, 519, 48, 'Tree: write your own message here'],
  ['sleigh.svg', 's', 49, 518, 46, 'Sleigh: write your own message here'],
  ['cocoa.svg', 's', 98, 515, 42, 'Cocoa: write your own message here'],
  ['train.svg', 's', 147, 511, 44, 'Train: write your own message here'],
];
// Hidden things on the main page: id, hint while it is not found, messages when tapped, name once found.
// Do not change an id. The ornaments above count too.
const SECRETS = [
  ['star', 'It shines the most', ['Party mode! 🌟'], 'The star throws a party'],
  ['moon', 'Someone is sleeping in the sky', ['Five more minutes… 🌙', 'Oh, hello! 🌙'], 'The moon woke up'],
  ['sky', 'One star is bluer than the others', ['A tree made of stars ✨'], 'The tree constellation'],
  ['cane', 'One star is more golden than the others', ['A candy cane in the sky ✨'], 'The candy cane constellation'],
  ['wish', 'Be quick when something crosses the sky', ['Make a wish! 🌠'], 'You caught a shooting star'],
  ['santa', 'He never stops for long', ['Special delivery: a bunny! 🪂'], 'A bunny jumped out of the sleigh'],
  [
    'fire',
    'It could use some wood',
    ['One more log 🪵', 'Nice and warm 🔥', 'That is a LOT of fire. Marshmallow? 🔥'],
    'You fed the fire',
  ],
  ['chair', 'Whose ears are those?', ['This bunny wants the armchair 🐰'], 'The bunny behind the armchair'],
  ['lamp', 'It has a switch', ['Click 💡'], 'You found the switch'],
  ['house', 'Knock knock', ['Who is there? A cookie! 🍪'], 'The gingerbread neighbour'],
  ['wolf', 'Two eyes in the forest', ['Awoooo! 🐺'], 'The wolf in the forest'],
  ['trunk', 'Somebody hides behind the tree', ['You found a bunny! 🐰'], 'The bunny behind the tree'],
  ['bunnies', 'Who left these footprints?', ['Five bunnies on the run! 🐰'], 'All five on the run'],
  ['snowman', 'What is under the hat?', ['A bunny lives here now 🎩'], 'The bunny under the hat'],
  ['roof', 'Somebody is on the roof of the snack bar', ['This bunny is guarding the snacks 🐰'], 'The bunny on the roof'],
];
const ornSrc = file => 'ornaments/' + file;
// =================================
