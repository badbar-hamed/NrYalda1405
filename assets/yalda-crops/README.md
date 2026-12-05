# Yalda campaign image crops

The source collage is split into six standalone PNG assets in `png/`:

- `png/01-hero-banner.png`: upper red campaign banner
- `png/02-audience-panel.png`: audience panel with its ribbon and fruit decoration
- `png/03-benefit-no-expiry.png`: no-expiry benefit card
- `png/04-benefit-real-views.png`: pay-per-real-view benefit card
- `png/05-benefit-priority.png`: priority-display benefit card
- `png/06-footer-cta.png`: lower green Yalda CTA banner

The original SVG crop definitions remain alongside the exports as editable source. The PNGs preserve the transparent cutouts and are ready to use directly. The original JPEG at the repository root is kept unchanged.

The GitHub Actions workflow `.github/workflows/export-yalda-png.yml` regenerates the PNG exports whenever one of the SVG crop definitions changes on this branch, and can also be run manually.
