# Apollo's Care Guide

A slide-style interactive care guide for Apollo, ready for GitHub Pages.

## Features
- One care topic per slide
- Next / Back navigation
- Tips menu to jump to any section
- Keyboard left/right arrow navigation
- Interactive meal, grooming, sleep-box, and probiotic trackers saved in the browser
- Direct Zooplus link to Apollo's Royal Canin Renal food
- WhatsApp health alert button configured for Apollo's human

## Publish on GitHub Pages
1. Create a new public GitHub repository.
2. Upload all files from this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select your main branch and `/ (root)`.
6. Save.

## WhatsApp
The site uses the Dutch international number `+31 6 26 42 74 35`, stored in `script.js` as `31626427435` for the `wa.me` link.

## Editing
- Content: `index.html`
- Design: `styles.css`
- Navigation and trackers: `script.js`
- Images: `assets/`


## New interaction features
- Desktop/Mobile preview switch on larger screens, with clean text-only controls.
- Device preview preference is remembered locally.
- Completing meal/grooming/sleep/probiotic tasks triggers a small celebration popup with confetti.
- Bonus **Play & Purr** slide includes:
  - Apollo Boop Counter
  - Find the Paw mini-game
  - Quick Care Quiz
- Progress and boop count are stored in the browser using localStorage.

The guide still responds naturally to real mobile screens even if the manual switch is hidden there.


## Apollo's vet
The Health Watch slide includes Apollo's vet, **BasicVets**, using the supplied logo and a direct Google Maps location button.


## Final bonus game
The Play & Purr slide now also includes a **Nap Box Meter**, where visitors can set Apollo's nap urgency and ask Apollo for a suitably dramatic response. Maximum loaf mode triggers a celebration.


## Six games total
The final Play & Purr slide now contains six interactions:
1. Boop Counter
2. Find the Paw
3. Quick Care Quiz
4. Nap Box Meter
5. Whisker-Friendly Pick
6. Water Refresh Challenge


## Start over behavior
Choosing **Start over** on the final slide now resets the Boop Counter back to 0 before returning to the Welcome slide.
