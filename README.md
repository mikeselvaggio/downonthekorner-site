# DownOnTheKorner.com

A network of locally owned Wilmington, DE businesses that refer customers to each other.

Plain static site: no build step, no dependencies.

## Files

- `index.html` is the page.
- `styles.css` holds all styling (colors and fonts are the variables at the top).
- `members.js` is the member list. Add a member by adding one line.
- `app.js` draws the member cards and category filter.
- `assets/` holds the badge and photos.

## Add a member

Edit `members.js`:

```js
{ name: "Business Name", category: "Home Services", photo: "assets/members/name.jpg", url: "https://example.com" }
```

`photo` and `url` are optional. Without a photo the card shows a gold letter tile.
A new category creates a new filter button automatically. Share a category with a link like `https://downonthekorner.com/?cat=Real%20Estate#members`.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Known limits of a static site

- The join form opens the visitor's email app (mailto). For submissions that arrive on their own, connect a form service such as Formspree and point the form's `action` at it.
- Hosting on GitHub Pages replaces Squarespace hosting. Keep Squarespace until the domain has been moved and the new site checked.
