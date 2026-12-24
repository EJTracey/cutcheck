# Release candidate v0.2 verification

2026-12-24, synthetic files only. No real building designs or customer data.

## Passed
- 30 assertions evaluating the actual application script with a simulated document/XML adapter.
- Desktop Chrome, managed private web preview:
  1. Built-in 1in × 1in example yields matching declared sheet size.
  2. 72 CSS px interpreted at 96 units/in yields mismatch.
  3. Ratio shows 75% width and height (19.05 × 19.05 mm vs 25.4 × 25.4 mm).
  4. Switching the import convention to 72 units/in yields match.
  5. Responsive dimensions remain unknown.
  6. Changing expected width to 2 inches yields mismatch.
  7. Clearing intended width yields unknown.
  8. Negative tolerance yields unknown.
  9. Resetting to the 72px example restores mismatch.
  10. File chooser: one-inch.svg matches, name and mm dimensions verified.
  11. File chooser: responsive.svg remains unknown.
- Desktop screenshot visually reviewed: comparison bars, status and controls render; the width and height numbers are legible.

## Not verified
- Python Playwright full suite in an independent local browser (binary unavailable).
- Mobile browser or physical-device layout, actual laser software or physical output, SVG geometry bounds, complex style-controlled SVG, DXF, PDF.
- Adoption, maintenance history, external users or published repository. No such claims made.

This is a declared viewport checker, not a physical-fit, fabrication-safety or machine calibration tool.
