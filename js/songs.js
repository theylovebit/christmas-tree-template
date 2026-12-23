'use strict';
/* Record player: needle and disc animation, kept in step with the Spotify player. */

let SPc = null,
  spReady = false,
  spBegun = false,
  spOn = false,
  spT = 0;
function spStart() {
  if (!SPc || !spReady) return;
  try {
    spBegun ? SPc.resume() : SPc.play();
  } catch (e) {}
  clearTimeout(spT);
  spT = setTimeout(() => {
    if (!spOn && cur === 'songs' && (tt.st === 'playing' || tt.st === 'starting'))
      toast('Tap ▶ on the player to start the music 🎶');
  }, 4500);
}
let tt = { st: 'idle', t0: 0, spin: 0, speed: 0, arm: 108, armFrom: 108, lift: 0, playAt: 0 };
const ez = x => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));

/** Needle down. fromSp is true when Spotify started it, to avoid an endless loop. */
function recPlay(fromSp) {
  if (tt.st === 'playing' || tt.st === 'starting') return;
  tt.armFrom = tt.arm;
  tt.st = 'starting';
  sfx('needle');
  tt.t0 = performance.now();
  npUi(true);
  $('np').classList.add('on');
  $('led').setAttribute('opacity', 1);
  if (!fromSp) spStart();
}

/** Needle up. */
function recStop(fromSp) {
  if (tt.st === 'idle' || tt.st === 'stopping') return;
  tt.armFrom = tt.arm;
  tt.st = 'stopping';
  tt.t0 = performance.now();
  npUi(false);
  $('np').classList.remove('on');
  $('led').setAttribute('opacity', 0.25);
  if (!fromSp && SPc) {
    try {
      SPc.pause();
    } catch (e) {}
  }
}
const ttToggle = () => {
  tt.st === 'idle' || tt.st === 'stopping' ? recPlay() : recStop();
};
$('playBtn').addEventListener('click', ttToggle);
let npTitle = '',
  spUri = '',
  spPos = 0,
  spDur = 0,
  spAt = 0;
function npUi(on) {
  $('playBtn').textContent = on ? '❚❚' : '▶\uFE0E';
  $('playBtn').setAttribute('aria-label', on ? 'Lift the needle' : 'Drop the needle');
  $('npS').textContent = on
    ? spOn || !SPc
      ? 'Now playing'
      : 'Dropping the needle…'
    : npTitle
      ? 'Paused'
      : 'Tap the record to play';
  $('npB').textContent = npTitle || 'Songs for you';
}
// puts a picture on the record label and on the little sleeve, but only once it has really loaded
function setCover(u) {
  if (!u) return;
  const i = new Image();
  i.onload = () => {
    const l = $('lbImg');
    l.setAttribute('href', u);
    l.setAttribute('opacity', 1);
    $('album').innerHTML = '';
    i.alt = 'Cover';
    $('album').appendChild(i);
  };
  i.src = u;
}
const oembed = u =>
  fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(u)).then(r =>
    r.ok ? r.json() : Promise.reject(),
  );

/** New song: fetch its name and cover for the record label. */
function spTrack(uri) {
  if (!uri || uri === spUri) return;
  const m = /^spotify:track:(\w+)/.exec(uri);
  if (!m) return;
  spUri = uri;
  oembed('https://open.spotify.com/track/' + m[1])
    .then(j => {
      if (spUri !== uri) return;
      npTitle = j.title || '';
      npUi(tt.st === 'playing' || tt.st === 'starting');
      setCover(j.thumbnail_url);
    })
    .catch(() => {
      npTitle = '';
      npUi(tt.st === 'playing' || tt.st === 'starting');
    });
}
$('tt').addEventListener('click', ttToggle);
let ttLast = 0;
let ttOn = false;
function ttLoop(now) {
  if (cur !== 'songs') {
    ttOn = false;
    return;
  }
  requestAnimationFrame(ttLoop);
  const dt = Math.min(0.05, (now - ttLast) / 1000 || 0);
  ttLast = now;
  const tg = tt.st === 'starting' || tt.st === 'playing' ? 200 : 0;
  tt.speed += (tg - tt.speed) * Math.min(1, dt * (tg ? 1.3 : 1.1));
  tt.spin = (tt.spin + tt.speed * dt) % 360;
  const e = (now - tt.t0) / 1000;
  if (tt.st === 'starting') {
    tt.lift = e < 0.5 ? ez(e / 0.5) : e < 1.7 ? 1 : 1 - ez((e - 1.7) / 0.5);
    tt.arm = e < 0.5 ? tt.armFrom : e < 1.7 ? tt.armFrom + (128.0 - tt.armFrom) * ez((e - 0.5) / 1.2) : 128.0;
    if (e >= 2.2) {
      tt.st = 'playing';
      tt.playAt = now;
      tt.lift = 0;
    }
  } else if (tt.st === 'playing') {
    const pg =
      spOn && spDur ? Math.min(1, (spPos + now - spAt) / spDur) : Math.min(1, (now - tt.playAt) / 180000);
    tt.arm += (128.0 + 11.1 * pg + Math.sin(now / 900) * 0.12 - tt.arm) * Math.min(1, dt * 3);
    tt.lift = 0;
  } else if (tt.st === 'stopping') {
    tt.lift = e < 0.5 ? ez(e / 0.5) : e < 1.5 ? 1 : 1 - ez((e - 1.5) / 0.5);
    tt.arm = e < 0.5 ? tt.armFrom : e < 1.5 ? tt.armFrom + (108 - tt.armFrom) * ez((e - 0.5) / 1) : 108;
    if (e >= 2) {
      tt.st = 'idle';
      tt.lift = 0;
    }
  }
  $('rec').setAttribute('transform', 'rotate(' + tt.spin.toFixed(2) + ' 124 135)');
  const sc = (1 + tt.lift * 0.06).toFixed(3),
    ang = tt.arm.toFixed(2);
  $('arm').setAttribute('transform', 'translate(302 44) rotate(' + ang + ') scale(' + sc + ')');
  $('armSh').setAttribute(
    'transform',
    'translate(' +
      (302 + tt.lift * 9).toFixed(1) +
      ' ' +
      (44 + tt.lift * 14).toFixed(1) +
      ') rotate(' +
      ang +
      ') scale(' +
      sc +
      ')',
  );
  $('armSh').setAttribute('opacity', (0.25 + tt.lift * 0.1).toFixed(2));
}
function spFallback() {
  if (SPc) return;
  $('spBox').innerHTML = EMB ? '<p class="soft">The player shows up here on the real website 🎶</p>' : SP_IFR;
}

/** Loads the Spotify player the first time the page is opened. */
function initSpotify() {
  if (!SPOTIFY_PLAYLIST_ID || initSpotify.d) return;
  initSpotify.d = 1;
  if (!ALBUM_COVER) {
    setCover(PLAYLIST_COVER);
    oembed('https://open.spotify.com/playlist/' + SPOTIFY_PLAYLIST_ID)
      .then(j => {
        if (!spUri) setCover(j.thumbnail_url);
      })
      .catch(() => {});
  }
  window.onSpotifyIframeApiReady = API => {
    if (!$('spEl')) return;
    try {
      API.createController(
        $('spEl'),
        { uri: 'spotify:playlist:' + SPOTIFY_PLAYLIST_ID, width: '100%', height: 352 },
        c => {
          SPc = c;
          c.addListener('ready', () => {
            spReady = true;
            if (tt.st === 'playing' || tt.st === 'starting') spStart();
          });
          // only lift the needle if music was really playing: the player also reports "paused" while it is still loading
          c.addListener('playback_started', ev => {
            if (ev.data) spTrack(ev.data.playingURI);
          });
          c.addListener('playback_update', ev => {
            if (!ev.data) return;
            if (spOn || !ev.data.isPaused) spTrack(ev.data.playingURI);
            spPos = ev.data.position || 0;
            spDur = ev.data.duration || 0;
            spAt = performance.now();
            if (!ev.data.isPaused) {
              if (!ev.data.playingURI && !(ev.data.position > 0)) return; // still loading
              if (!spOn) {
                spOn = spBegun = true;
                npUi(true);
              }
              recPlay(true);
            } else if (spOn) {
              spOn = false;
              recStop(true);
            }
          });
        },
      );
    } catch (e) {
      spFallback();
    }
  };
  const sc = document.createElement('script');
  sc.src = 'https://open.spotify.com/embed/iframe-api/v1';
  sc.async = true;
  sc.onerror = spFallback;
  document.body.appendChild(sc);
  setTimeout(spFallback, 8000);
}
