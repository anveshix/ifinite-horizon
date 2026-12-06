# Keep simulator calculations in a pure module, separate from drawing

Every **Simulator** declares its fields, objectives and limits and exposes a pure `calculate()` in `assets/va-simulator-core.js`; canvas drawing and panels live in `assets/va-simulator.js`. This lets `npm run test:sim` verify the science (sign conventions, ratios, edge cases such as an object at the focus) in plain Node with no browser, at the cost of a second file to touch when adding a simulator.
