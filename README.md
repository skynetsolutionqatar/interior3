# SkyInterior v2

A ten-page interior design studio template with full-bleed image heroes. Built with plain HTML, Tailwind CSS v4, vanilla JS, GSAP, Phosphor Light, Inter. No framework, no backend.

```
git clone https://github.com/skynetsolutionqatar/interior3.git
cd interior3
npm install
npm run build    # vendor files + assets/css/styles.css
npm run dev      # rebuild the CSS on save
npm run serve    # http://localhost:4102
```

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `services.html` | Residential, commercial and turnkey, plus an FAQ |
| `projects.html` | Nine projects with a filter; `?type=Residential` preselects one |
| `project.html` | Example project page |
| `about.html` | Story, studio, values, team |
| `process.html` | The four steps |
| `contact.html` | Enquiry form; `?type=`, `?space=` and `?start=` prefill it (the home enquiry bar uses this) |
| `privacy.html`, `terms.html` | Outlines for your own legal text |
| `404.html` | Page not found |

The header and footer are repeated in every file, so make each change in all ten.

## Buttons

Edit in `src/input.css`. Hover and keyboard focus show the same state; pressing scales the button down at once. With reduced motion the colours cross-fade and nothing moves.

| Class | Effect |
|---|---|
| `btn` | Press feedback; use on every button |
| `btn-fill` + tone | Pill with an icon dot; colour floods out from the dot on hover |
| `btn-olive`, `btn-light`, `btn-ghost`, `btn-line` | Tones: on light, on dark, outline on dark or photo, outline on light |
| `btn-sm` | Smaller dot and text |
| `roll` | Wraps an arrow icon; a second arrow rolls in on hover |

```html
<a href="contact.html" class="btn btn-fill btn-olive">Label
  <span class="btn-dot roll" aria-hidden="true"><i class="ph-light ph-arrow-right"></i></span></a>
```

## Deviations from the board

- The board covers the desktop home page only. The other nine pages, and all phone and tablet layouts, are extended from it.
- "Process" is added to the nav, and a "See how we work" button to the home process section.
- Home's filter dims non-matching cards so the bento stays put; the projects page hides them.

## Before you launch

- [ ] Connect the enquiry form: it shows a thank-you message but **sends nothing yet** (`assets/js/main.js`)
- [ ] Replace everything in `[brackets]`, and the sample figures (120+ projects, 15 awards)
- [ ] Swap the stock project photos for your own work, and the stock team photo on the home page (`team*.jpg`) for your real team
- [ ] Add reviewed privacy and terms text

## Credits

Photos from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license).

<details>
<summary>Photo credits</summary>

| File | Photographer | Source |
|---|---|---|
| `living.jpg` | D5 Render | [View](https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-large-window--_eNaluvWv0) |
| `dining.jpg` | Julia | [View](https://unsplash.com/photos/brown-wooden-table-with-chairs-JggpIf_rt4E) |
| `commercial.jpg` | Jose Losada | [View](https://unsplash.com/photos/black-and-brown-chairs-and-tables-DyFjxmHt3Es) |
| `studio.jpg` | Eric Human | [View](https://unsplash.com/photos/fabric-swatches-sketches-and-vase-on-a-table-kpipTG3gIk8) |
| `project-1.jpg` | Aalo Lens | [View](https://unsplash.com/photos/modern-living-room-with-large-windows-and-comfortable-seating-LqGf5UvHCZ8) |
| `project-2.jpg` | Musemind | [View](https://unsplash.com/photos/a-room-with-a-desk-and-a-chair-srTPWPbK0Dg) |
| `project-3.jpg` | Prydumano Design | [View](https://unsplash.com/photos/a-living-room-with-a-large-green-couch-VZ2z8ozzy10) |
| `project-4.jpg` | Kam Idris | [View](https://unsplash.com/photos/a-room-with-a-table-chairs-and-a-plant-with-lights-wMzpa3WsDkI) |
| `project-5.jpg` | Aalo Lens | [View](https://unsplash.com/photos/modern-lobby-with-marble-reception-desk-and-plants-pt0nGH-NvoA) |
| `project-6.jpg` | Le Quan | [View](https://unsplash.com/photos/a-bedroom-with-a-bed-and-a-chair-ErDrzSvSNv4) |
| `project-7.jpg` | Polina Kuzovkova | [View](https://unsplash.com/photos/an-empty-restaurant-with-green-tables-and-chairs--UL713I8tQk) |
| `project-8.jpg` | Prydumano Design | [View](https://unsplash.com/photos/a-modern-living-room-with-a-large-window-vIbxvHj9m9g) |
| `project-9.jpg` | SPurno Animation Studio | [View](https://unsplash.com/photos/a-modern-kitchen-with-a-bar-and-stools-80DAbtNfh4k) |
| `detail-dining.jpg` | Gaëlle Lewyllie | [View](https://unsplash.com/photos/a-wooden-table-with-green-chairs-in-a-room-L45EHVR2xDY) |
| `detail-bedroom.jpg` | mk. s | [View](https://unsplash.com/photos/a-bed-with-a-lamp-and-pillows-hI7l4BRVgeQ) |
| `detail-bathroom.jpg` | Peter Muniz | [View](https://unsplash.com/photos/modern-bathroom-with-stone-tiles-and-wooden-vanity-9OKuf13OidA) |
| `detail-kitchen.jpg` | Bilal Mansuri | [View](https://unsplash.com/photos/a-kitchen-with-white-cabinets-and-a-wooden-ceiling-PkepZpGteGQ) |
| `service-residential.jpg` | Spacejoy | [View](https://unsplash.com/photos/white-and-gray-sofa-chair-near-window-Kh4tedFdHz4) |
| `service-commercial.jpg` | Aalo Lens | [View](https://unsplash.com/photos/modern-lounge-area-with-contemporary-furniture-and-large-windows-yGEohCLnrl0) |
| `service-turnkey.jpg` | Caroline Badran | [View](https://unsplash.com/photos/modern-kitchen-island-with-dining-area-and-concrete-ceiling-FU13vB_pm_4) |
| `about-wide.jpg` | andy chiu | [View](https://unsplash.com/photos/modern-living-room-with-stylish-furniture-and-ambient-lighting-MfbQOer86JI) |
| `process-1.jpg` | Mohammad Lotfian | [View](https://unsplash.com/photos/person-holding-orange-material-sample-D6mlvnGbAVg) |
| `process-2.jpg` | Ryan Ancill | [View](https://unsplash.com/photos/white-printer-paper-beside-pen-and-pen-0w1MiTY78h0) |
| `process-3.jpg` | Olek Buzunov | [View](https://unsplash.com/photos/interior-room-undergoing-renovation-with-exposed-walls-and-doorway-R2olgus7AO4) |
| `process-4.jpg` | Spacejoy | [View](https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-fire-place-EVjqpcn79AM) |
| `contact.jpg` | Puscas Adryan | [View](https://unsplash.com/photos/modern-living-room-with-natural-light-and-wooden-accents-2cfj0Y5ch00) |
| `not-found.jpg` | Thanos Pal | [View](https://unsplash.com/photos/brown-and-green-plant-on-brown-wooden-table-lPZZXH9sjZU) |
| `team.jpg`, `team-1.jpg` to `team-3.jpg` | Not confirmed | [Image](https://images.unsplash.com/photo-1552664730-d307ca884978) |

</details>
