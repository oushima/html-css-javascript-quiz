export const languages = ['nl', 'en-US', 'ja']

export function preferredLanguage(saved, preferences) {
  if (languages.includes(saved)) return saved
  for (const locale of preferences) {
    const language = languages.find(lang => lang.split('-')[0] === locale.split('-')[0].toLowerCase())
    if (language) return language
  }
  return 'nl'
}

export const messages = {
  menu: ['Quizmenu', 'Quiz menu', 'クイズメニュー'],
  home: ['CodeQuiz, naar start', 'CodeQuiz home', 'CodeQuiz ホーム'],
  automatic: ['Automatisch', 'Automatic', '自動'],
  language: ['Taal', 'Language', '言語'],
  rules: ['Spelregels', 'How to play', '遊び方'],
  scores: ['Scores', 'Scores', 'スコア'],
  sound: ['Geluid', 'Sound', 'サウンド'],
  enable: ['Geluid aanzetten', 'Turn sound on', '音をオンにする'],
  disable: ['Geluid uitzetten', 'Turn sound off', '音をオフにする'],
  intro: ['Hoe goed ken jij HTML, CSS en JavaScript?', 'How well do you know HTML, CSS and JavaScript?', 'HTML・CSS・JavaScript の腕試し。'],
  length: ['10 vragen', '10 questions', '全10問'],
  time: ['± 5 min', 'About 5 min', '約5分'],
  pass: ['6 goed om te slagen', '6 to pass', '6問正解で合格'],
  start: ['Start quiz', 'Start quiz', 'クイズを始める'],
  shortcut: ['of druk op', 'or press', 'または'],
  by: ['Gemaakt door', 'Made by', '制作'],
  frames: ['Wireframes', 'Wireframes', 'ワイヤーフレーム'],
  test: ['Testplan', 'Test plan', 'テスト計画'],
  close: ['Sluiten', 'Close', '閉じる'],
  how: [
    'Je krijgt tien vragen. Kies telkens één antwoord. Je ziet meteen wat er klopt en waarom.',
    'Pick one answer for each of ten questions. You’ll see the right answer and why it works after each choice.',
    '全10問です。答えを1つ選ぶと、すぐに正解と解説が表示されます。'
  ],
  goal: [
    'Elk goed antwoord is één punt waard. Met zes punten ben je geslaagd. Er is geen tijdslimiet.',
    'Each correct answer earns one point. Six points are enough to pass. There’s no time limit.',
    '1問につき1点で、6点以上で合格です。制限時間はありません。'
  ],
  practice: [
    'Je mag terugkijken, maar je eerste keuze telt. Na afloop kun je je fouten opnieuw oefenen. Oefenrondes tellen niet mee voor de top tien.',
    'You can look back, but your first choice counts. At the end you can retry the questions you missed. Practice rounds stay off the scoreboard.',
    '前の問題に戻っても答えは変更できません。終了後に間違えた問題だけを復習できます。復習の結果はランキングに入りません。'
  ],
  keys: [
    'Kies met de toetsen A t/m D en ga verder met Enter.',
    'Use keys A through D to answer and Enter to move on.',
    'A～D のキーで回答し、Enter キーで次へ進みます。'
  ],
  best: ['Beste scores', 'Top scores', 'ランキング'],
  empty: ['Speel een quiz om hier je eerste score te zien.', 'Finish a quiz to see your first score here.', 'クイズを最後まで解くと、ここにスコアが表示されます。'],
  local: ['De tien beste scores in deze browser. Bij gelijke scores wint de snelste tijd.', 'The top ten on this browser. The faster time breaks a tie.', 'このブラウザでの上位10件です。同点の場合はタイムが短い順に並びます。'],
  place: ['Plek', 'Rank', '順位'],
  score: ['Score', 'Score', '得点'],
  duration: ['Tijd', 'Time', 'タイム'],
  date: ['Datum', 'Date', '日付'],
  stop: ['Stoppen', 'Quit', '終了'],
  quit: ['Stoppen met de quiz?', 'Quit this round?', 'クイズを終了しますか？'],
  warning: ['Je verliest de antwoorden van deze ronde.', 'You’ll lose your answers from this round.', '今回の回答は保存されません。'],
  continue: ['Verder spelen', 'Keep playing', '続ける'],
  previous: ['Vorige', 'Previous', '前へ'],
  next: ['Volgende', 'Next', '次へ'],
  finish: ['Bekijk uitslag', 'See results', '結果を見る'],
  progress: ['Beantwoorde vragen', 'Questions answered', '回答済みの問題数'],
  question: ['Vraag', 'Question', '問題'],
  training: ['Oefenen', 'Practice', '復習'],
  right: ['Goed!', 'Correct!', '正解！'],
  wrong: ['Niet goed.', 'Incorrect.', '不正解。'],
  chosen: ['Jouw antwoord', 'Your answer', 'あなたの回答'],
  correct: ['Juiste antwoord', 'Correct answer', '正解'],
  perfect: ['Alles goed!', 'Perfect score!', '全問正解！'],
  passed: ['Geslaagd!', 'You passed!', '合格！'],
  failed: ['Nog even oefenen', 'Keep practicing', 'もう少し練習しよう'],
  practiced: ['Oefenronde klaar', 'Practice complete', '復習完了'],
  unsaved: ['Je browser kan deze score niet bewaren.', 'Your browser couldn’t save this score.', 'このブラウザではスコアを保存できませんでした。'],
  unavailable: ['Je browser geeft geen toegang tot je scores.', 'Your browser blocked access to your scores.', 'ブラウザの設定によりスコアを表示できません。'],
  again: ['Nieuwe quiz', 'New quiz', '新しいクイズ'],
  retry: ['Oefen je fouten', 'Retry missed questions', '間違えた問題を復習'],
  review: ['Je antwoorden', 'Your answers', '回答一覧'],
  copy: ['Kopieer score', 'Copy score', 'スコアをコピー'],
  copied: ['Score gekopieerd.', 'Score copied.', 'スコアをコピーしました。'],
  manual: ['Kopieer de geselecteerde tekst.', 'Copy the selected text.', '選択されたテキストをコピーしてください。']
}
