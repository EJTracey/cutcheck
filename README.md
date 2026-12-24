# CutCheck

A small browser-based SVG sheet-scale preflight tool for fabrication, print and model-making workflows.

## Try it
Download this folder and open `index.html` in your browser. No server, account, install, or API key needed. Choose an SVG, enter the expected full sheet width and height, and select the import convention. Three fictional examples are built in. The result distinguishes a size match, mismatch and unknown.

- The CSS convention is 96 px per inch. Some laser import tools also offer a legacy 72 units per inch interpretation; choose the one matching the actual importer.
- The SVG viewBox and physical viewport are not interchangeable. Check the document dimensions before checking individual parts.
- Supports SVG width and height declared in mm, cm, in, pt, pc, px or unitless values. Relative/missing values and potentially overriding stylesheets are treated conservatively. Displays viewBox aspect-ratio warnings.
- Files are read locally without rendering untrusted SVG, network access, account sign-in or editing the source. This version does not inspect PDF/DXF, individual geometry, kerf, machine calibration, or fit. A passing result does not guarantee a correct cut.
- The default 0.1 mm threshold is only a configurable document-size comparison example, not advice about fabrication tolerances.

References: [CSS absolute units](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types), [SVG viewBox](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/viewBox), [LightBurn settings](https://docs.lightburnsoftware.com/latest/Reference/SettingsPreferences/).

## Development
The standalone app is in `index.html`; fictional examples in `examples/`. Browser smoke and regression tests use Python Playwright with Chromium (run `python test.py` from this directory). No runtime dependencies.

## Release status
v0.2 initial public preview. No claim of adoption, external contributors, or physical-machine verification. No proprietary applications, source files, designs, algorithms, images or data included. Licensed under MIT. See LICENSE.

## Planned next steps
Check actual exported files with consent, add documentation and alternate platform tests, collect genuine feedback and maintain releases. PDF support is a possible future enhancement, not implemented.

The local simulated-document test also runs with Node and the dev-only package `xml-js` (install and pin dependencies using `npm install --save-dev xml-js@1.6.11`; then `node test-local.cjs`). The simulated-document test passed 30 checks. In addition, the app was exercised in a real desktop Chrome session: 9 interaction/ratio checks and 2 actual SVG file-selection cases passed. The Python browser test is included but the local Chromium binary was unavailable, so its full suite has not run. Mobile device testing and physical cut calibration remain unverified. To use an existing Chromium executable, set `BROWSER_PATH`; otherwise install Playwright's supported browser through its normal setup instructions.
