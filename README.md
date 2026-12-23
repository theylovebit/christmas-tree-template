# Christmas tree gift site

An interactive Christmas scene to give to someone. There are six presents under the tree: a playlist, a letter, coupons, "open when" notes, a page with two cities under the same moon, and a watch list. There is also a snack bar with five mini games, 42 hidden things to find, and generated music.

It is plain HTML, CSS and JavaScript. There is nothing to install or build.

## Make it yours

Almost everything is at the top of [`js/content.js`](js/content.js):

| Setting | What it changes |
| --- | --- |
| `TO_NAME`, `FROM_NAME` | The names used around the site |
| `LETTER`, `LETTER_PHOTO` | The letter and an optional photo |
| `COUPONS` | The coupons and their details |
| `OPEN_WHEN` | The "open when" envelopes |
| `SPOTIFY_PLAYLIST_ID` | Your playlist |
| `PLACE_A`, `PLACE_B` | The two places on the moon page |
| `WATCHLIST` | Movies and series |
| `PICS` | The picture ornaments and their messages |
| `SECRETS` | The hidden things and their messages |

**Your own ornaments:** put pictures (svg, png, webp or jpg) in `ornaments/` and change the file names in `PICS`.

**The link preview:** in `index.html`, replace `https://example.com/` with the address of your site. The preview picture is `og.jpg`.

**After replacing a picture:** change the number in `CACHE` in `sw.js`, so returning visitors get the new one.

## Try it

```
python3 -m http.server
```

Then open http://localhost:8000. Add `?reset` to the address to start again with everything closed.

## Put it online

Any static host works, such as Netlify or GitHub Pages. Upload the whole folder.

The page asks search engines not to list it (`noindex` in `index.html`). Anyone who has the link can still open it, so leave out anything you want to keep private.

## Credits

The font is Caveat, under the SIL Open Font License (`fonts/LICENSE.txt`). The coastlines are from Natural Earth (public domain). The carols are old public domain melodies.
