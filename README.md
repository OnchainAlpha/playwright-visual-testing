# Playwright visual testing demo with a changed-pixel budget

**[Try the live demo →](https://onchainalpha.github.io/playwright-visual-testing/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare two 8 × 8 icons. Toggle pixels in the candidate, reveal the differences and set a budget for how many changed pixels the comparison can accept.

![Three orange outlines identify differences between two paper boat icons. The initial budget allows only two.](preview.png)

## Try it in your browser

The opening pair differs at three cells, or **4.7%** of the 64 logical pixels. The initial budget allows two, so the comparison fails. Select **Allow three** to see equality pass without changing either icon.

Click any orange-outlined cell to restore that pixel. **Match baseline** restores the whole icon. Turn off the outlines to compare the shapes without annotations.

The optional browser test below captures the enlarged candidate element. Its first run needs a reference screenshot. Review that reference before relying on future comparisons. The screenshot allowance counts actual image pixels, while the interactive model counts cells.

This offline simulation compares binary cells exactly. An orange outline marks a difference. Playwright screenshot assertions compare rendered image pixels, so their counts can differ from this enlarged grid. No screenshots are captured here.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { compare, baseline, sample } = require("./model.js");
const result = compare(baseline, sample(), 3);
console.log(result.changed.length, result.pass); // 3 true
```

[Download the demo](https://github.com/OnchainAlpha/playwright-visual-testing/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The demo and model tests run offline with no package installation.

## Playwright Test example

This optional example uses the local demo as its fixture. In an existing Playwright Test project, save it as `demo.spec.mjs` beside `index.html`. See the [Playwright documentation](https://playwright.dev/docs/test-snapshots) for the API behind this exercise.

```js
import { test, expect } from "@playwright/test";

test("playwright-visual-testing", async ({ page }) => {
  await page.goto(new URL("./index.html", import.meta.url).href);
  const icon = page.getByTestId("candidate");
  await expect(icon).toHaveScreenshot("candidate.png", { maxDiffPixels: 2 });
});
```

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20playwright-visual-testing) to request access. Mention `playwright-visual-testing` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
