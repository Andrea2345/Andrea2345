# Lando Norris — Fan Site

A React + Vite + Tailwind fan site modeled on the information architecture of
[landonorris.com](https://landonorris.com/): a hero with career highlights, On
Track / Off Track sections, a Helmets Hall of Fame gallery, a World Drivers'
Champion showcase, partners & campaigns, socials, and a footer with sign-up.

Photography is represented with tinted placeholder cards (no scraped images
are used).

## Structure

```
src/
  data.js               content for every section (nav, quotes, helmets, socials, ...)
  components/
    Header.jsx          sticky nav with mobile menu
    Hero.jsx             headline, next-race pill, quote, moments gallery
    OnTrack.jsx           results / stats section
    OffTrack.jsx          campaigns & shoots section
    Helmets.jsx           Helmets Hall of Fame gallery
    WorldChampion.jsx     championship showcase + store CTA
    Partners.jsx          partners & campaigns section
    Socials.jsx           social links
    Footer.jsx            pages, follow-on, business enquiries, sign-up
    Marquee.jsx           looping ticker heading
    PhotoCard.jsx         tinted placeholder photo card
    Icons.jsx             inline social icons
```

## Running locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`; preview it with `npm run preview`.

## Static HTML version

`static/` contains a dependency-free HTML/CSS/JS copy of the same site — no
build step required. Open `static/index.html` directly in a browser, or serve
the folder (e.g. `python3 -m http.server` from inside `static/`).
