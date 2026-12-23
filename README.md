# Christmas tree gift site

An interactive Christmas scene to personalize and give to someone. It is plain HTML, CSS and JavaScript, with nothing to install or build.

![A decorated Christmas tree at night with six presents, a fireplace and a snack bar](docs/preview.jpg)

## What's inside

- **Six presents to open:** a letter, coupons, a record player for your playlist, "open when" notes, two cities under the same moon, and a watch list.
- **A snack bar with five mini games:** gummy bears, cola, cake, chocolate and a merging game.
- **42 hidden things to find:** 27 ornaments and 15 surprises around the scene.
- **Music and sounds** made in the browser, with a button to turn them off.

It works on phones and computers.

## Get started

1. **Get the files.** Press **Code**, then **Download ZIP**, and unzip it. If you use Git, you can clone the repository instead.
2. **Open `index.html`** in your browser to look around. Tap the star to turn the lights on.
3. **Open `js/content.js`** in any text editor and change the names and texts. Keep the quotes and commas as they are.
4. **Save and reload the page** to see your changes.
5. **Put it online** when you're happy with it (see below).

To start again with every present closed, tap the star on top of the tree five times, then five more. On a website or local server, you can also add `?reset` to the address.

## What you can change

These are all in [`js/content.js`](js/content.js):

| Setting | What it changes |
| --- | --- |
| `TO_NAME`, `FROM_NAME` | Who the site is for, and who made it |
| `LETTER_TITLE`, `LETTER`, `SIGNED` | The letter |
| `LETTER_PHOTO`, `LETTER_CAPTION` | An optional photo under the letter |
| `COUPONS` | The coupons and their details |
| `OPEN_WHEN` | The "open when" notes |
| `SPOTIFY_PLAYLIST_ID` | Your playlist: the part after `/playlist/` in its Spotify link |
| `PLACE_A`, `PLACE_B` | The two cities on the moon page |
| `WATCHLIST` | Movies and series |
| `PICS` | The ornaments and the message each one shows |
| `SECRETS` | The hints and messages of the hidden things |

**Your own ornaments:** put your pictures (svg, png, webp or jpg) in `ornaments/`, then change the file names in `PICS`.

**The link preview:** this is what people see when you send them the link. In `index.html`, replace `https://example.com/` with the address of your site. The picture is `og.jpg`.

## Put it online

Any host for static websites works. Two free options:

- **Netlify:** drag the whole folder onto [Netlify Drop](https://app.netlify.com/drop). Sign up for a free account there to keep the site online.
- **GitHub Pages:** in your own copy of the repository, open **Settings**, then **Pages**, and choose the `main` branch.

Search engines are asked not to list the site, but anyone with the link can open it. If your repository is public, people can also read your letter there. Leave out anything you want to keep private.

If you replace a picture after the site is online, also change the number in `CACHE` in `sw.js`, so returning visitors get the new one.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page |
| `js/content.js` | Your texts and settings |
| `js/` | The scene, the presents, the games and the sounds |
| `css/style.css` | Colors and layout |
| `ornaments/` | The pictures on the tree |
| `sw.js` | Lets the site open without internet after the first visit |

## Credits

- Font: Caveat, under the SIL Open Font License (`fonts/LICENSE.txt`)
- Coastlines: Natural Earth (public domain)
- Carols: traditional melodies in the public domain

Product names in the mini games belong to their owners. This project is not connected to them.
