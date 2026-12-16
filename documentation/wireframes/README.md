# CodeQuiz wireframes

Each board shows the start, language menu, rules, question, feedback, quit dialog, expanded answer review and local scores. The last two views show the first screenful of a scrollable page.

| Board | Viewport | Layout |
| --- | --- | --- |
| [Desktop](desktop.svg) | 1440 × 900 | Split introduction, two columns of answers |
| [Tablet](tablet.svg) | 768 × 1024 | Stacked introduction, two columns of answers |
| [Phone](phone.svg) | 390 × 844 | Stacked introduction, one answer per row |

Run `npm run wireframes` to rebuild the three editable SVGs. [The generator](../../scripts/wireframes.js) plays a repeatable round in Chromium, measures the visible controls and turns their positions into shapes. Text bars stand in for variable copy. The crossed rectangle marks the illustration.

![Phone flow](phone.svg)

![Tablet flow](tablet.svg)

![Desktop flow](desktop.svg)
