import { imageFor, picturedIn } from './images';
import { phrases, type Phrase } from './phrases';

type Script = 'both' | 'kana' | 'romaji';
type Kind = 'meaning' | 'anime';

interface Question {
  phrase: Phrase;
  kind: Kind;
  options: string[];
  answer: string;
}

const ROUND = 10;
const VOICE_CREDIT = 'Voices: VOICEVOX:四国めたん, VOICEVOX:ずんだもん, VOICEVOX:青山龍星, VOICEVOX:白上虎太郎';
const RANKS: Array<[min: number, kana: string, romaji: string, line: string]> = [
  [10, '神', 'kami', 'A god walks among us.'],
  [8, '先輩', 'senpai', 'People will beg you to notice them.'],
  [5, '後輩', 'kouhai', 'Promising. Keep watching "for the plot".'],
  [0, 'ばか', 'baka', 'It\'s not like the quiz wanted you to win or anything.'],
];

const root = document.querySelector<HTMLElement>('#app');
if (root === null) throw new Error('Missing #app in index.html');
const app: HTMLElement = root;

// ---------- small helpers ----------

type Child = Node | string | null | false;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, string> = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  for (const child of children) if (child !== null && child !== false) node.append(child);
  return node;
}

function button(label: Child[], className: string, onClick: () => void): HTMLButtonElement {
  const b = el('button', { type: 'button', class: className }, ...label);
  b.addEventListener('click', onClick);
  return b;
}

function shuffle<T>(items: readonly T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}

function load(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function save(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage is a convenience only.
  }
}

const canSynthesize = 'speechSynthesis' in window;
let playing: HTMLAudioElement | null = null;

/** The browser's own Japanese voice: only a fallback for when a recorded clip cannot be played. */
function synthesize(text: string): void {
  if (!canSynthesize) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = 0.9;
  const voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith('ja'));
  if (voice) utterance.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function clipUrl(phrase: Phrase): string {
  const slug = phrase.romaji
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `./audio/${slug}.mp3`;
}

const clips = new Map<string, HTMLAudioElement>();

/** Fetches the clip ahead of time, so it starts the moment it is asked for. */
function preload(phrase: Phrase): HTMLAudioElement {
  const url = clipUrl(phrase);
  let audio = clips.get(url);
  if (audio === undefined) {
    audio = new Audio(url);
    audio.preload = 'auto';
    clips.set(url, audio);
  }
  return audio;
}

/**
 * Plays the clip recorded for the phrase with VOICEVOX (public/audio, made by scripts/tts.py). `auto` marks a
 * play the visitor did not ask for: if the browser refuses it, stay silent instead of falling back.
 */
function speak(phrase: Phrase, auto = false): void {
  if (playing !== null && !playing.paused) playing.pause();
  const audio = preload(phrase);
  playing = audio;
  audio.currentTime = 0;
  audio.play().catch(() => {
    if (!auto) synthesize(phrase.kana);
  });
}

function speakButton(phrase: Phrase): HTMLButtonElement {
  const b = button(['🔊'], 'speak', () => speak(phrase));
  b.setAttribute('aria-label', `Hear "${phrase.romaji}"`);
  return b;
}

function picture(phrase: Phrase): HTMLImageElement | null {
  const src = imageFor(phrase.romaji);
  if (src === null) return null;
  const alt = phrase.source ?? picturedIn(phrase.romaji) ?? 'Anime frame';
  return el('img', { class: 'pic', src, alt, title: alt, loading: 'lazy' });
}

function sourceLine(phrase: Phrase): string {
  if (phrase.source) return phrase.source;
  const who = picturedIn(phrase.romaji);
  return 'Stock phrase: heard in practically every anime.' + (who ? ` Pictured: ${who}${/[.!?]$/.test(who) ? '' : '.'}` : '');
}

// ---------- questions ----------

function animeOf(phrase: Phrase): string | null {
  return phrase.source ? (phrase.source.split(',')[0] ?? '').trim() : null;
}

/** Two titles of one franchise would make an unfair pair of options. */
function franchise(title: string): string {
  return title.replace(/^The End of |^Neon Genesis /, '');
}

function makeQuestion(phrase: Phrase, kind: Kind): Question {
  if (kind === 'anime') {
    const answer = animeOf(phrase) ?? '';
    const others = new Set<string>();
    for (const p of phrases) {
      const title = animeOf(p);
      if (title !== null && franchise(title) !== franchise(answer)) others.add(title);
    }
    return { phrase, kind, answer, options: shuffle([answer, ...shuffle([...others]).slice(0, 3)]) };
  }
  const answer = phrase.meaning;
  const others = shuffle(phrases.filter((p) => p !== phrase && p.meaning !== answer)).slice(0, 3);
  return { phrase, kind, answer, options: shuffle([answer, ...others.map((p) => p.meaning)]) };
}

function makeRound(): Question[] {
  return shuffle(phrases)
    .slice(0, ROUND)
    .map((phrase) => makeQuestion(phrase, phrase.source && Math.random() < 0.5 ? 'anime' : 'meaning'));
}

// ---------- state ----------

const storedScript = load('script');
let script: Script = storedScript === 'kana' || storedScript === 'romaji' ? storedScript : 'both';
let best = Number(load('best') ?? 0) || 0;
let round: Question[] = [];
let index = 0;
let score = 0;
let streak = 0;
let onKey: ((event: KeyboardEvent) => void) | null = null;

document.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  onKey?.(event);
});

function show(...children: Child[]): void {
  onKey = null;
  app.replaceChildren(...children.filter((c): c is Node | string => c !== null && c !== false));
  window.scrollTo({ top: 0 });
}

// ---------- shared pieces ----------

/** The phrase in the chosen script; the hidden half appears on tap or once answered. */
function phraseView(phrase: Phrase, revealed: boolean): HTMLElement {
  const kana = el('p', { class: 'kana', lang: 'ja' }, phrase.kana);
  const romaji = el('p', { class: 'romaji' }, phrase.romaji);
  const box = el('div', { class: 'phrase' });
  if (script === 'both' || revealed) {
    box.append(kana, romaji);
    return box;
  }
  const hidden = script === 'kana' ? romaji : kana;
  const reveal = button([script === 'kana' ? 'show romaji' : 'show kana'], 'reveal', () => reveal.replaceWith(hidden));
  if (script === 'kana') box.append(kana, reveal);
  else box.append(reveal, romaji);
  return box;
}

function scriptPicker(): HTMLElement {
  const choices: Array<[Script, string]> = [
    ['both', 'かな + romaji'],
    ['kana', 'かな only'],
    ['romaji', 'romaji only'],
  ];
  const group = el('div', { class: 'picker', role: 'group', 'aria-label': 'Writing shown on the cards' });
  for (const [value, label] of choices) {
    const b = button([label], 'pick', () => {
      script = value;
      save('script', value);
      for (const other of group.children) other.setAttribute('aria-pressed', String(other === b));
    });
    b.setAttribute('aria-pressed', String(script === value));
    group.append(b);
  }
  return group;
}

// ---------- screens ----------

function showStart(): void {
  show(
    el(
      'section',
      { class: 'panel start' },
      el('p', { class: 'sfx', 'aria-hidden': 'true', lang: 'ja' }, '何？！'),
      el('h1', {}, 'Guess the Meme'),
      el(
        'p',
        { class: 'lead' },
        `Learn Japanese the way the internet did: ${phrases.length} anime lines that became memes. ` +
          'Guess what each one really means, or which anime it escaped from.',
      ),
      scriptPicker(),
      el(
        'div',
        { class: 'actions' },
        button([`Start: ${ROUND} phrases`], 'primary', startRound),
        button(['Phrasebook'], 'secondary', showBook),
      ),
      best > 0 && el('p', { class: 'best' }, `Best so far: ${best}/${ROUND}`),
      el('p', { class: 'credit', lang: 'ja' }, VOICE_CREDIT),
    ),
  );
  onKey = (event) => {
    if (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement)) startRound();
  };
}

function startRound(): void {
  round = makeRound();
  index = 0;
  score = 0;
  streak = 0;
  showQuestion();
}

function showQuestion(): void {
  const question = round[index];
  if (question === undefined) {
    showResult();
    return;
  }
  const { phrase } = question;
  let answered = false;

  const prompt = question.kind === 'anime' ? 'Which anime is this from?' : 'What does it mean?';
  const feedback = el('div', { class: 'feedback', 'aria-live': 'polite' });
  const options = el('div', { class: 'options' });
  const card = el('div', { class: 'card' }, phraseView(phrase, false), speakButton(phrase));

  const answer = (choice: string, chosen: HTMLButtonElement): void => {
    if (answered) return;
    answered = true;
    const right = choice === question.answer;
    score += right ? 1 : 0;
    streak = right ? streak + 1 : 0;
    for (const b of options.querySelectorAll('button')) {
      b.disabled = true;
      if (b.dataset['value'] === question.answer) b.classList.add('right');
    }
    if (!right) chosen.classList.add('wrong');
    card.replaceChildren(phraseView(phrase, true), speakButton(phrase));
    card.classList.add(right ? 'hit' : 'miss');

    const last = index === round.length - 1;
    const next = button([last ? 'See your rank' : 'Next'], 'primary', () => {
      index += 1;
      showQuestion();
    });
    feedback.append(
      el(
        'div',
        { class: 'explain' },
        el(
          'div',
          {},
          el('p', { class: `verdict ${right ? 'right' : 'wrong'}` }, right ? verdictRight() : 'Nope.'),
          el('p', { class: 'meaning' }, phrase.meaning),
          el('p', { class: 'vibe' }, phrase.vibe),
          el('p', { class: 'source' }, sourceLine(phrase)),
          next,
        ),
        picture(phrase),
      ),
    );
    next.focus();
    status.textContent = statusText();
  };

  question.options.forEach((option, i) => {
    const b = button([el('kbd', {}, String(i + 1)), el('span', {}, option)], 'option', () => answer(option, b));
    b.dataset['value'] = option;
    options.append(b);
  });

  const statusText = (): string =>
    `${index + 1}/${round.length} · score ${score}` + (streak >= 2 ? ` · combo ×${streak}` : '');
  const status = el('p', { class: 'status' }, statusText());

  show(el('section', { class: 'panel quiz' }, status, card, el('h2', {}, prompt), options, feedback));
  speak(phrase, true);
  const upcoming = round[index + 1];
  if (upcoming !== undefined) preload(upcoming.phrase);

  onKey = (event) => {
    const n = Number(event.key);
    const target = options.querySelectorAll('button')[n - 1];
    if (!answered && target) target.click();
  };
}

function verdictRight(): string {
  if (streak >= 5) return `すごい！ Combo ×${streak}`;
  if (streak >= 3) return `やった！ Combo ×${streak}`;
  return 'Correct!';
}

function showResult(): void {
  const rank = RANKS.find(([min]) => score >= min) ?? RANKS[RANKS.length - 1];
  if (rank === undefined) throw new Error('No ranks defined');
  const [, kana, romaji, line] = rank;
  const record = score > best;
  if (record) {
    best = score;
    save('best', String(best));
  }
  const again = button(['Again'], 'primary', startRound);
  show(
    el(
      'section',
      { class: 'panel result' },
      el('p', { class: 'status' }, `You scored ${score}/${round.length}` + (record ? ' · new best!' : '')),
      el('p', { class: 'rank', lang: 'ja' }, kana),
      el('p', { class: 'romaji' }, romaji),
      el('p', { class: 'lead' }, line),
      el('div', { class: 'actions' }, again, button(['Phrasebook'], 'secondary', showBook), button(['Home'], 'secondary', showStart)),
    ),
  );
  again.focus();
}

function showBook(): void {
  const list = el('ul', { class: 'book' });
  for (const phrase of phrases) {
    list.append(
      el(
        'li',
        {},
        el(
          'div',
          { class: 'book-text' },
          el(
            'div',
            { class: 'book-head' },
            el('span', { class: 'kana', lang: 'ja' }, phrase.kana),
            speakButton(phrase),
          ),
          el('span', { class: 'romaji' }, phrase.romaji),
          el('span', { class: 'meaning' }, phrase.meaning),
          el('span', { class: 'vibe' }, phrase.vibe),
          el('span', { class: 'source' }, sourceLine(phrase)),
        ),
        picture(phrase),
      ),
    );
  }
  show(
    el(
      'section',
      { class: 'panel' },
      el('div', { class: 'actions' }, button(['← Home'], 'secondary', showStart), button(['Start quiz'], 'primary', startRound)),
      el('h1', {}, 'Phrasebook'),
      list,
      el('p', { class: 'credit' }, 'Pictures: frames from the anime; the shows and characters belong to their owners.'),
      el('p', { class: 'credit', lang: 'ja' }, VOICE_CREDIT),
    ),
  );
}

showStart();
