# Checking a round

Run `npm ci`, then `npx playwright install --only-shell chromium webkit firefox`. Run `npm run check` for the whole suite. Node.js 22.13 or newer runs the tools. The Nu checker uses Java 17 or newer and can fetch a runtime on first use.

| Command | What it checks |
| --- | --- |
| `npm run lint` | ESLint, Stylelint and HTML Validate. Warnings fail the JavaScript and CSS checks. |
| `npm test` | Question mix, answer keys, language coverage, shuffle, scoring, practice and the local top ten. |
| `npm run build` | Vite creates a static, relative-path build in `dist/`. |
| `npm run validate` | W3C Nu checks the source HTML, CSS and SVGs including wireframes. The full suite also passes the built HTML, CSS and SVGs to Nu. |
| `npm run test:browser` | Playwright runs the built quiz on Chromium, WebKit and Firefox at the three [wireframe sizes](wireframes). Each size runs in Dutch, US English and Japanese. |

Browser tests fail on console warnings, errors, bad HTTP responses, uncaught exceptions, off-site resource requests and horizontal overflow. The Dutch phone run in Chromium adds axe accessibility checks and a second round with browser storage blocked.

### Things to try by hand

1. **Start.** Open a private window. The scores dialog should be empty. Close it and press Enter. No student number is required.
2. **Answer.** Pick the wrong option. Check that the selected option and the right answer have distinct symbols and that the explanation stays visible.
3. **Go back.** Answer a second question, then go back and forward. Both choices must stay locked. The score must stay the same.
4. **Change language.** Switch between Dutch, US English and Japanese. Check the prompt, explanation, dialogs and button labels. The code, option order and points must stay the same. Reload to check the manual choice. Reset to Automatic. The first supported browser language takes effect, with Dutch as the fallback. Change the browser language mid-round and check again.
5. **Quit.** Choose Quit and cancel. The question stays put. Confirming instead returns to the start without saving a score.
6. **Finish.** Five points should fall short and six should pass. The timer stops on the last answer. Expand the review and check the original snippet. Retry mistakes and confirm that practice leaves the ranking unchanged.
7. **Copy.** Check that the copied result contains only the verdict, score and time. On plain HTTP or when clipboard access is denied, copy the selected text manually.
8. **Accessibility.** Try Tab, Shift+Tab, Enter, Escape and A through D. Check visible focus, the language menu and dialog focus return. Repeat with reduced motion and at 200% zoom.
9. **Motion.** Open the language menu and try arrow keys, Home, End, Escape, Tab and an outside click. Hover over each quit action. Check that the labels stay level. Open and close a review answer, then reverse direction halfway through. With reduced motion enabled, all controls should settle immediately.

With `npm run dev` running, check both local addresses in a second terminal. The quiz should open on each. A different project can occupy the same port on IPv6 while Vite listens on IPv4.

```sh
BASE_URL=http://localhost:5328/ npm run test:browser
BASE_URL=http://127.0.0.1:5328/ npm run test:browser
```

To check another host, set `BASE_URL` to its full URL when running `npm run test:browser`. Set `BROWSER=chrome` to use an installed copy of Chrome. Each test opens an isolated browser context.
