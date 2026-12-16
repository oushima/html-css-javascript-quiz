// The correct option comes first in the source. Each round shuffles a copy.
// Each translation pairs the question with the explanation shown after a choice.
export const html = [
  {
    options: ['<script>', '<javascript>', '<code>', '<source>'],
    nl: ['Met welk element laad je een JavaScript-bestand?', 'Een script met een src-attribuut laadt het bestand. Het element <code> laat alleen de tekst zien.'],
    'en-US': ['Which element loads a JavaScript file?', 'A script with a src attribute loads the file. The <code> element just displays text.'],
    ja: ['JavaScript ファイルを読み込む要素はどれ？', 'script 要素の src 属性にファイルを指定します。code 要素はコードを文字として表示します。']
  },
  {
    code: '<label for="city">City</label>\n<input type="text">',
    options: ['id="city"', 'name="city"', 'for="city"', 'value="city"'],
    nl: ['Welk attribuut voeg je aan het invoerveld toe om het aan dit label te koppelen?', 'De waarde van for moet gelijk zijn aan het id van het veld. Klik je op het label, dan krijgt het veld de focus.'],
    'en-US': ['Which attribute should you add to the input to connect it to this label?', 'The label’s for value must match the input’s id. Clicking the label then focuses the field.'],
    ja: ['入力欄にどの属性を追加するとラベルと結び付く？', 'label の for と入力欄の id を同じ値にします。ラベルをクリックすると入力欄にフォーカスが移ります。']
  },
  {
    options: ['<button type="button">', '<button type="submit">', '<input type="submit">', '<button type="reset">'],
    nl: ['Welke knop in een formulier doet uit zichzelf niets als je erop klikt?', 'Met type="button" bepaal je zelf wat er gebeurt. De andere knoppen versturen het formulier of zetten het terug.'],
    'en-US': ['Which button in a form has no default action?', 'With type="button", you decide what happens. The other buttons submit or reset the form.'],
    ja: ['フォーム内でクリックしても、既定では何もしないボタンはどれ？', 'type="button" なら動作を自分で指定できます。他のボタンはフォームを送信するか、初期状態に戻します。']
  },
  {
    options: ['alt=""', 'alt="image"', 'title=""', 'role="img"'],
    nl: ['Hoe geef je aan dat een afbeelding puur decoratief is?', 'Een leeg alt-attribuut vertelt een schermlezer dat de afbeelding geen informatie toevoegt.'],
    'en-US': ['How do you mark an image as purely decorative?', 'An empty alt attribute tells screen readers that the image adds no information.'],
    ja: ['装飾だけの画像であることをどう伝える？', 'alt 属性を空にすると、読み上げる情報がないことをスクリーンリーダーに伝えられます。']
  },
  {
    options: ['<main>', '<aside>', '<header>', '<nav>'],
    nl: ['Welk element bevat de hoofdinhoud van een pagina?', 'Met <main> kunnen bezoekers die een schermlezer gebruiken direct naar de hoofdinhoud springen.'],
    'en-US': ['Which element identifies the main content of a page?', 'The <main> landmark lets screen reader users jump straight to the main content.'],
    ja: ['ページの主要な内容を表す要素はどれ？', 'main 要素を使うと、スクリーンリーダーで主要な内容に直接移動できます。']
  },
  {
    code: '<details>\n  <___>FAQ</___>\n  <p>42</p>\n</details>',
    options: ['summary', 'caption', 'label', 'legend'],
    nl: ['Welk element maakt van “FAQ” de uitklapbare kop?', 'Bij <details> is <summary> de kop waarmee je de rest opent en sluit. Daar is geen JavaScript voor nodig.'],
    'en-US': ['Which element makes “FAQ” the heading you can expand?', 'Inside <details>, the <summary> toggles the rest of the content without any JavaScript.'],
    ja: ['「FAQ」を開閉できる見出しにする要素はどれ？', 'details 内の summary を押すと、JavaScript を使わずに残りの内容を開閉できます。']
  },
  {
    options: ['<ol>', '<ul>', '<li>', '<dl>'],
    nl: ['Welk element gebruik je voor een lijst met stappen in een vaste volgorde?', 'Een <ol> is een geordende lijst. Elke stap staat in een eigen <li>.'],
    'en-US': ['Which element groups steps that must be followed in order?', 'An <ol> is an ordered list. Each step belongs in its own <li>.'],
    ja: ['順番が決まっている手順をまとめる要素はどれ？', 'ol は順序のあるリストです。各手順はそれぞれ li に入れます。']
  },
  {
    code: '<a href="#intro">Intro</a>',
    options: ['id="intro"', 'class="intro"', 'href="intro"', 'title="intro"'],
    nl: ['Welk attribuut op een sectie maakt die sectie het doel van deze link?', 'Het stuk na het hekje verwijst naar het id van een element op de pagina.'],
    'en-US': ['Which attribute makes a section the target of this link?', 'The part after the hash sign matches the id of an element on the page.'],
    ja: ['このリンクの移動先にするには、セクションにどの属性を付ける？', 'ハッシュ記号の後の文字列は、ページ内の要素の id に対応します。']
  }
]

export const css = [
  {
    code: '<p class="note">Hi!</p>',
    options: ['.note', '#note', 'note', 'p > note'],
    nl: ['Welke selector past bij deze alinea?', 'Een punt selecteert een klasse. Met een hekje selecteer je een id.'],
    'en-US': ['Which selector matches this paragraph?', 'A dot selects a class. A hash sign selects an id.'],
    ja: ['この段落に一致するセレクターはどれ？', 'クラスを指定するときは先頭にピリオドを付けます。ハッシュ記号は id を指定します。']
  },
  {
    code: '.box {\n  box-sizing: border-box;\n  width: 120px;\n  padding: 10px;\n  border: 2px solid;\n}',
    options: ['120px', '140px', '144px', '96px'],
    nl: ['Hoe breed is dit blok, inclusief de rand?', 'Bij border-box vallen de opvulling en de rand binnen de opgegeven breedte van 120 pixels.'],
    'en-US': ['How wide is this block, including its border?', 'With border-box, both padding and border fit inside the specified width of 120 pixels.'],
    ja: ['このブロックの境界線を含む幅は？', 'border-box では、指定した幅の 120 ピクセルに余白と境界線が含まれます。']
  },
  {
    code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}',
    options: ['3', '1', '2', '4'],
    nl: ['Hoeveel kolommen definieert deze regel?', 'repeat(3, 1fr) maakt drie kolommen die elk één deel van de vrije ruimte krijgen.'],
    'en-US': ['How many columns does this rule define?', 'repeat(3, 1fr) creates three columns, each allocated one share of the free space.'],
    ja: ['このルールで定義される列の数は？', 'repeat(3, 1fr) は空きスペースを分け合う列を 3 つ作ります。']
  },
  {
    code: '.row { display: flex; }',
    options: ['gap', 'padding', 'border-spacing', 'line-height'],
    nl: ['Welke eigenschap maakt alleen ruimte tussen de flexitems?', 'gap voegt tussenruimte toe. Padding maakt ruimte langs de binnenrand van de rij.'],
    'en-US': ['Which property adds space only between the flex items?', 'gap adds space between items. Padding adds space along the inside edges of the row.'],
    ja: ['フレックスアイテムの間だけに余白を入れるプロパティは？', 'gap はアイテムの間に余白を作ります。padding は行の内側の縁に余白を作ります。']
  },
  {
    code: '<style>\n  p { color: red; }\n  .note { color: blue; }\n  p { color: green; }\n</style>\n<p class="note">Hi!</p>',
    options: ['blue', 'green', 'red', 'black'],
    nl: ['Welke kleur krijgt de tekst?', 'De klasseselector .note is specifieker dan p. Hij wint ook van de laatste regel.'],
    'en-US': ['What color will the text be?', 'The class selector .note is more specific than p, so it wins even though another p rule comes later.'],
    ja: ['文字は何色になる？', 'クラスセレクター .note は p より詳細度が高いので、後にある p の指定よりも優先されます。']
  },
  {
    code: ':root { --ink: navy; }',
    options: ['color: var(--ink)', 'color: --ink', 'color: $ink', 'color: ink()'],
    nl: ['Hoe gebruik je deze variabele als tekstkleur?', 'Met var() lees je de waarde van een CSS-variabele. Hier wordt de tekst marineblauw.'],
    'en-US': ['How do you use this variable as the text color?', 'var() reads a CSS custom property. Here it gives the text a navy color.'],
    ja: ['この変数を文字色に使うには？', 'var() でカスタムプロパティの値を参照します。ここでは文字色が紺色になります。']
  },
  {
    code: 'html { font-size: 20px; }\nmain { font-size: 16px; }\nmain p { font-size: 1.5rem; }',
    options: ['30px', '24px', '20px', '16px'],
    nl: ['Hoe groot is de tekst in een alinea binnen main?', 'De eenheid rem gaat uit van de lettergrootte van het <html>-element. Anderhalf keer 20 is 30.'],
    'en-US': ['What is the font size of a paragraph inside main?', 'The rem unit uses the root font size. Multiply 20 by 1.5 to get 30.'],
    ja: ['main 内の段落の文字サイズは？', 'rem はルート要素の文字サイズが基準です。20 の 1.5 倍で 30 になります。']
  },
  {
    code: '.box { padding: 4px 8px 12px 16px; }',
    options: ['16px', '4px', '8px', '12px'],
    nl: ['Hoeveel ruimte zit er links binnen het blok?', 'De vier waarden lopen met de klok mee, van boven via rechts en onder naar links.'],
    'en-US': ['How much padding is on the left?', 'The four values go clockwise from the top, then right, bottom and left.'],
    ja: ['左側の内余白はどれだけある？', '4 つの値は上から時計回りに、上、右、下、左の順に適用されます。']
  }
]

export const javascript = [
  {
    code: 'const x = "5"\nconsole.log(x === 5)',
    options: ['false', 'true', '5', 'undefined'],
    nl: ['Wat verschijnt er in de console?', 'Bij === moeten type en waarde overeenkomen. Een tekenreeks en een getal hebben een ander type.'],
    'en-US': ['What appears in the console?', 'Strict equality requires matching types and values. A string and a number have different types.'],
    ja: ['コンソールに表示されるのは？', '厳密等価演算子 === は型と値の両方を比較します。文字列と数値は型が異なります。']
  },
  {
    code: 'function double(n) {\n  return n * 2\n}',
    options: ['double(4)', 'double[4]', 'double + 4', 'double()'],
    nl: ['Welke expressie geeft 8 terug?', 'Met ronde haakjes roep je de functie aan. Het argument 4 wordt de waarde van n.'],
    'en-US': ['Which expression returns 8?', 'Parentheses call the function. The argument 4 becomes the value of n.'],
    ja: ['8 を返す式はどれ？', '関数の呼び出しには丸括弧を使います。引数の 4 が n の値になります。']
  },
  {
    code: 'let i = 0\nwhile (i < 3) {\n  i++\n}\nconsole.log(i)',
    options: ['3', '0', '2', '4'],
    nl: ['Welke waarde heeft i na de lus?', 'De lus telt telkens één op. Zodra i gelijk is aan 3, is de voorwaarde niet meer waar.'],
    'en-US': ['What is the value of i after the loop?', 'Each pass adds one. As soon as i reaches 3, the condition becomes false.'],
    ja: ['ループが終わったときの i の値は？', '繰り返すたびに 1 が加わります。i が 3 になると条件が偽になり、ループが終わります。']
  },
  {
    code: 'const a = { point: { x: 1 } }\nconst b = { ...a }\nb.point.x = 7\nconsole.log(a.point.x)',
    options: ['7', '1', 'undefined', 'null'],
    nl: ['Wat verschijnt er in de console?', 'De kopie is oppervlakkig. Beide objecten verwijzen nog naar hetzelfde point, dus x verandert voor allebei.'],
    'en-US': ['What appears in the console?', 'The spread creates a shallow copy. Both objects still refer to the same point, so x changes for both.'],
    ja: ['コンソールに表示されるのは？', 'スプレッド構文で作るのは浅いコピーです。どちらも同じ point を参照するので、両方の x が変わります。']
  },
  {
    code: 'const sizes = [4, 8, 12]\nconsole.log(sizes.at(-1))',
    options: ['12', '4', '8', 'undefined'],
    nl: ['Wat verschijnt er in de console?', 'Met een negatieve index telt at() vanaf het einde. De index -1 geeft het laatste element.'],
    'en-US': ['What appears in the console?', 'A negative index makes at() count from the end. Index -1 returns the last item.'],
    ja: ['コンソールに表示されるのは？', 'at() に負の数を渡すと末尾から数えます。-1 は最後の要素を指します。']
  },
  {
    code: '<p id="demo">Hello</p>',
    options: ['document.querySelector("#demo")', 'document.querySelector("demo")', 'document.getElementById("#demo")', 'document.querySelector(".demo")'],
    nl: ['Hoe selecteer je deze alinea op id?', 'querySelector gebruikt een CSS-selector. Bij getElementById zou je alleen "demo" doorgeven.'],
    'en-US': ['How do you select this paragraph by its id?', 'querySelector takes a CSS selector. With getElementById you would pass just "demo".'],
    ja: ['この段落を id で選択するには？', 'querySelector は CSS セレクターを受け取ります。getElementById なら "demo" だけを渡します。']
  },
  {
    code: 'const points = 0\nconsole.log(points ?? 10)',
    options: ['0', '10', 'false', 'null'],
    nl: ['Wat verschijnt er in de console?', 'De operator ?? gebruikt het alternatief alleen bij null of undefined. Nul blijft dus nul.'],
    'en-US': ['What appears in the console?', 'The ?? operator uses the fallback only for null or undefined. Zero stays zero.'],
    ja: ['コンソールに表示されるのは？', '?? は左辺が null または undefined の場合だけ右辺を使います。0 はそのまま残ります。']
  },
  {
    code: 'const a = [3, 1, 2]\nconst b = a.toSorted()\nconsole.log(a[0])',
    options: ['3', '1', '2', 'undefined'],
    nl: ['Wat verschijnt er in de console?', 'toSorted() sorteert een kopie. De oorspronkelijke array a begint nog steeds met 3.'],
    'en-US': ['What appears in the console?', 'toSorted() sorts a copy. The original array a still starts with 3.'],
    ja: ['コンソールに表示されるのは？', 'toSorted() はコピーを並べ替えます。元の配列 a の先頭は 3 のままです。']
  }
]
