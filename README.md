# INZIO Sales & Solutions — Professional Website

A responsive React + TypeScript + Vite website for showcasing architectural aluminium, glass, commercial workspace and modular interior solutions.

## Run in VS Code

1. Extract the ZIP.
2. Open the `inizio-sales-solutions` folder in VS Code.
3. Make sure Node.js LTS is installed.
4. Open the VS Code terminal and run:

```powershell
npm install
npm run dev
```

5. Open the local Vite URL shown in the terminal, normally `http://localhost:5173`.

For production:

```powershell
npm run build
npm run preview
```

## Website panel

The main solutions panel contains 10 divisions and their requested options:

1. **Aluminium window systems** — sliding, casement, fixed, tilt & turn, slide & fold, top/bottom hung, combination, slim-profile, corner glass, acoustic, thermal-break, DGU and triple-glazed options.
2. **Balcony & railing systems** — frameless, aluminium, stainless-steel, toughened/laminated glass, French balcony, balcony enclosures, sliding/folding balcony systems and canopies.
3. **Glass & aluminium partitions** — frameless, framed, full-height, double-glazed, acoustic, frosted, fluted, decorative, office-cabin, movable, sliding, folding and conference-room partitions.
4. **Aluminium & glass doors** — sliding, slim sliding, lift & slide, slide & fold, casement, French, pivot, automatic, frameless, office, panel, heavy-duty entrance, balcony and multi-track doors.
5. **Office layout & commercial** — executive and glass cabins, workstations, open layouts, conference and meeting rooms, reception, office doors, storage, custom furniture, acoustic systems and collaborative spaces.
6. **Modular kitchens** — L, U, straight, parallel, island, peninsula, open, handleless, acrylic, PU, laminate, veneer, membrane, glass-shutter and aluminium-profile kitchens, plus pantry, tall, pull-out and corner storage.
7. **Modular furniture & storage** — wardrobes, sliding wardrobes, walk-ins, TV/display/crockery/bar units, study tables, bookshelves, shoe racks, vanity/dressing units, cabinets, wall units, bedroom, living-room and office furniture.
8. **Interior & architectural doors** — entrance, flush, laminate, veneer, PU, membrane, WPC, glass, aluminium-frame, hidden-frame, pocket, folding, fire-rated, acoustic and designer doors.
9. **Architectural glass & façades** — structural glazing, curtain walls, spider glazing, ACP cladding, glass façades, shopfronts, commercial glazing, skylights, canopies, louvres, decorative, toughened, laminated, frosted, tinted and reflective glass.
10. **Special glass & exterior solutions** — staircase railings, shower enclosures, bathroom partitions, shower doors, mirrors, shelves, tabletops, pergolas, louvres, glass enclosures and custom glass installations.

The options are shown as a catalogue for discussion. Confirm which items INZIO actually supplies, fabricates or installs before publishing availability claims.

## Included interactions

- Category filtering by business division
- Search across category names and the subcategory lists
- Category selection that opens a detailed option panel
- Gallery category filters and image lightbox
- Customer selection checklist
- FAQ accordion
- Enquiry form that prepares an email to the project contact

## Brand and images

- Old company showroom, signboard and catalogue photographs supplied in the earlier draft have been removed.
- A new inline SVG brand symbol and wordmark are used; no image file is used as the logo.
- Category photos are third-party visual references hosted on their original websites. Image URLs may change or block external embedding; a designed fallback is shown if a remote image does not load.
- These references are not INZIO installations and must not be presented as company project photographs. Obtain the relevant permissions/licences or replace with INZIO-owned imagery before commercial launch.

Current reference-image domains include:
- homedoorsllc.com — sliding aluminium window
- lumon.com — balcony glazing
- kontesta.lt — aluminium / glass partition
- homedepot.com image CDN — folding patio door
- bkare-mimarlik.com — glass-partitioned office
- static.wixstatic.com — modular kitchen
- yybcdn.com — fitted wardrobe
- construct.md — concealed-frame veneer door
- hennovatepvtltd.com — glass façade
- kbauthority.com — glass shower enclosure

## Before launch

- Confirm the official company name, logo approval and final brand colours.
- Replace reference imagery with licensed or INZIO-owned product and installation photos.
- Confirm the product list, technical specifications, glass compatibility, hardware, finishes, warranties and installation scope.
- Confirm `projects@inzio.in` is the correct enquiry email.
- Connect a secure backend/CRM to store enquiries. The current form opens the visitor's default email application and does not store submissions.
- Add official phone number, address, privacy policy, terms and any verified social links.


## INZIO logo & animation update
- The header logo is now an original, scalable inline SVG wordmark based on the supplied reference: silver I/Z/I/O lettering, a red geometric N and red detail on the initial i.
- The slogan line reads “PRECISION · INNOVATION · PERFECTION”; the supporting brand descriptor is “SALES & SOLUTIONS”.
- Old raster INZIO brand / showroom / catalogue logo files are not included.
- Added a logo draw-in/pulse, animated hero image drift, rotating architectural orbit lines, moving category ribbon, scroll-reveal entrances, refined card and button hover motion, and a gentle headline highlight.
- Animations respect the user's `prefers-reduced-motion` accessibility setting.

## Build verification
The TypeScript project check is intended to run with `npm run build`. The source ZIP supplied for this update included a dependency directory missing Rollup's platform-specific optional package in this execution environment. The final archive excludes `node_modules`; run `npm install` on the development machine to install the correct platform dependencies before building.
