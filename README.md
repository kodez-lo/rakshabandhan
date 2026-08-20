# RakhiVerse — Premium Production Build

A cinematic Raksha Bandhan experience crafted by **Krishna | Kodez**.

## Experience flow

1. Cinematic loading intro — `rakhi-loading.mp4`
2. Full-screen hero — `rakhi-hero.mp4`
3. Interactive Rakhi ritual — names, Tilak, Rakhi tying and sweets
4. Personalized wish-card generator — download/share
5. Royal Rakhi collection — custom SVG illustrations
6. Memory time-capsule — add personal sibling memories locally
7. Cinematic gift reveal — `rakhi-gift-bg.mp4` + interactive gift box
8. Personalized final surprise + sharing
9. Krishna | Kodez creator signature

## Production assets

```text
public/
  videos/
    rakhi-loading.mp4
    rakhi-hero.mp4
    rakhi-gift-bg.mp4
  posters/
    rakhi-loading.jpg
    rakhi-hero.jpg
    rakhi-gift-bg.jpg
```

## Premium UX upgrades

- Scroll progress indicator
- Desktop experience journey rail
- Accessible skip link and focus states
- Reduced-motion support
- Mobile particle reduction
- Custom in-app toast notifications
- Error boundary fallback
- Personalization synced across Rakhi ritual, wish card and gift reveal
- Cinematic film-grain treatment
- Responsive video posters/fallbacks
- Production-ready SEO/social metadata

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

The final package includes all three cinematic MP4 assets.

## Final audit

See `FINAL_AUDIT_REPORT.md` for the final source-level audit, fixes, media verification, and build-verification note.
