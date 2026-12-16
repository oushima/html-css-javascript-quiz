<img src="assets/mascot.webp" alt="" width="134" align="right">

# CodeQuiz

**[Play the quiz](https://oushima.github.io/html-css-javascript-quiz/)** &nbsp; / &nbsp; Nederlands · English (US) · 日本語

I built the first version at Windesheim to learn how a web page responds to a click. Years later, the school’s student lookup stopped working. Now the first click takes you straight to a question.

## What does `0 ?? 10` return?

Pick an answer and the quiz explains why. Each round draws **10 questions** from a set of 24. Six correct answers earn a pass. At the end, open any answer to see the code again, or play just the questions you missed.

Press **A** through **D** to answer and **Enter** to continue. Language defaults to **Automatic**. Choose a language to keep it across visits, or switch back to follow your browser.

## Under the hood

[HTML](index.html) supplies the controls, [CSS](style.css) adapts the layout, and [JavaScript](quiz.js) shuffles and scores the round. The browser keeps your language and ten best scores. No account, server API or runtime dependencies.

## Run locally

Use Node.js 22.13 or newer. The development tools stay out of the quiz.

```sh
npm ci
npx playwright install --only-shell chromium webkit firefox
npm run dev
```

Open [localhost:5328](http://localhost:5328/). `npm run dev:lan` shares the live preview on your network. `npm run check` runs the linters, tests, production build and W3C Nu validation. The static build lands in `dist/`.

[Wireframes](documentation/wireframes) &nbsp; / &nbsp; [Test plan](documentation/testplan.md) &nbsp; / &nbsp; [Question bank](questions.js)
