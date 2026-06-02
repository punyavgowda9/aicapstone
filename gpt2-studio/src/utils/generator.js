// Sentence-complete text trimming
export function countWords(text) {
  return text.split(/\s+/).filter(w => /[a-zA-Z]/.test(w)).length;
}

export function splitSentences(text) {
  return text.match(/[^.!?]+[.!?]+(\s|$)/g) || [text];
}

export function trimToCompleteSentences(text, maxWords) {
  const sentences = splitSentences(text.trim());
  let accumulated = [];
  let total = 0;
  for (const sent of sentences) {
    const w = countWords(sent);
    if (total + w > maxWords && accumulated.length > 0) break;
    accumulated.push(sent.trim());
    total += w;
    if (total >= maxWords) break;
  }
  return (accumulated.length ? accumulated.join(' ') : sentences[0]).trim();
}

// ── Sentence fragment banks ──────────────────────────────────────────────────
// Each variant is built by randomly combining an OPENER + MIDDLE + CLOSER
// from independent lists, so you never get the same text twice.

const BANKS = {
  story: {
    openers: [
      "there lived a peculiar clockmaker whose timepieces showed not the hour, but the emotion of whoever held them.",
      "a young cartographer discovered that the edges of her maps kept changing overnight.",
      "an ancient library stood with books that rewrote themselves each midnight.",
      "a wandering musician found that every song she played caused the nearest river to change course.",
      "the last lighthouse keeper on the coast had not seen a ship in eleven years, until the night one arrived sailing against the wind.",
      "a girl who could speak to shadows discovered they had been keeping secrets from their owners for centuries.",
    ],
    middles: [
      "Nobody in the village believed her at first, yet the evidence kept mounting.",
      "She had kept this secret for years, afraid of what it would mean if others found out.",
      "The discovery upended everything she thought she knew about the world.",
      "For three days she said nothing, watching and waiting to be certain.",
      "Her grandmother had warned her this day would come, though she had never quite believed it.",
      "The strangest part was not the thing itself, but how ordinary it had begun to feel.",
    ],
    closers: [
      "By the time she understood what it meant, it was already too late to look away.",
      "That was the night everything changed, though she would not realise it until much later.",
      "She folded the letter, placed it in her coat pocket, and walked out into the rain.",
      "Whatever came next, she knew she could not go back to pretending she had never seen it.",
      "The clock on the mantelpiece struck midnight, and the house went very still.",
    ],
  },
  science: {
    openers: [
      "something deeply unusual had been hiding inside the background noise for decades.",
      "the compound behaved completely differently at exactly 37 degrees Celsius — the temperature of the human body.",
      "the telescope had been pointed at the same patch of sky for six months when the signal appeared.",
      "every lab rat in the trial had recovered completely — a result so clean it looked manufactured.",
      "the algorithm had flagged the same anomaly forty-seven times before anyone thought to look at it.",
      "the fossil was three hundred million years older than anything else in the layer — which was, scientifically speaking, impossible.",
    ],
    middles: [
      "It was not a flaw in the equipment. She had checked three times.",
      "The peer review committee rejected the paper twice before the data became undeniable.",
      "Two independent labs had reproduced the result without knowing about each other.",
      "She ran the numbers again, then called her colleague at three in the morning.",
      "The implications were either extraordinary or deeply alarming — possibly both.",
      "Fifteen years of work had prepared her for this moment, yet she still felt completely unprepared.",
    ],
    closers: [
      "She stared at the printout and realised no natural phenomenon could account for it.",
      "She locked the laboratory door and began writing the most important email of her career.",
      "The grant application could wait. This could not.",
      "Whatever this was, it had been here far longer than anyone had thought to look.",
      "She saved the file, backed it up in three places, and did not sleep that night.",
    ],
  },
  text: [
    "my neighbour's parrot learned to order pizza online and I have been afraid to check my account since Tuesday. Long story. I'll explain everything tomorrow over coffee.",
    "I found out the gym closes on every day I planned to go and I have decided to interpret this as a message from the universe. Eating a biscuit now. See you at 7.",
    "so apparently I put the keys in the freezer again. This is the third time this month. I'm choosing not to think about what that means. Still coming to dinner.",
    "the presentation went fine except for the part where I called the client by the wrong name for twenty minutes. They didn't say anything either. We just kept going. See you later.",
    "I accidentally replied-all to the entire company with a voice memo of me singing. It was a long one. HR says it's fine but nobody is making eye contact. How's your day going.",
    "my phone autocorrected 'in a meeting' to 'in a meatball' and I only noticed after I sent it to my manager. She replied 'same'. I think we're fine. Call me after 6.",
    "I told the delivery driver to leave it at the door and he left it at someone else's door two streets away. I found it. We're okay. I just wanted you to know it happened.",
    "turns out the plant I've been watering for three years is fake. I feel a complicated range of emotions about this. Anyway. Are you free Friday.",
  ],
  fantasy: [
    "every mirror in the kingdom had gone dark overnight. Not broken — dark, as though something on the other side had pressed a hand against the glass. The royal glassmaker was the only one who refused to be afraid, because she knew exactly what lived there.",
    "a human settlement had been built on the dragon's bones, completely unaware. It watched from a ridge three miles north, amused and deeply offended. After three centuries of sleep it had expected something more dramatic than a suburb.",
    "the sword had been in the stone for so long that a small ecosystem had developed around it — mosses, a family of birds, a philosophical hedgehog who had opinions about destiny.",
    "the prophecy was accurate in every detail except one: the chosen one had already died of old age, two generations before the relevant evil had bothered to show up.",
    "the enchanted forest was enchanted in a very minor way — it occasionally rearranged itself so that walks took slightly longer than expected, and mushrooms appeared in places you would rather they hadn't.",
    "the wizard's apprentice had mastered every spell in the first volume and half of the second, which was impressive until you considered that the third volume was the one with all the dangerous ones in it.",
  ],
  ai: [
    "fundamentally redefining what it means to be an expert. Tasks that once demanded a decade of study can now be done in an afternoon, and the professions built around that scarcity are quietly reinventing themselves.",
    "collapsing the gap between intention and creation. Anyone who can describe what they want can now build it, regardless of whether they have ever written code, composed music, or studied design.",
    "raising questions that no previous generation has had to answer: who is responsible for a decision made by a system nobody fully understands, and what do we owe the people it affects?",
    "changing not just what work gets done, but what work means. The hardest adjustment is not technical. It is the quieter question of what people are for, once the things they were for can be done without them.",
    "moving faster than the regulations designed to contain it — not out of malice, but because the people writing the rules are using tools that were not built for this kind of speed.",
    "forcing a long-overdue conversation about what we actually value, now that many of the things we said we valued turn out to have been proxies for something else entirely.",
  ],
  future: [
    "grown so accustomed to clean energy that the concept of a fossil fuel required a footnote in school textbooks. Children learned about coal the way their grandparents had learned about whaling.",
    "solved the last of the century's great medical crises, leaving philosophers with an uncomfortable new question: what does it mean to live well, now that living long is no longer the hard part?",
    "forgotten what it felt like to be bored. The harder problem, the one nobody had anticipated, was forgetting what it felt like to be alone with your own thoughts long enough to have any.",
    "rebuilt most of its coastal cities twice, which was expensive, but had also produced an unexpected side effect: a generation of engineers who were extraordinarily good at building things that could be rebuilt.",
    "stopped arguing about whether the climate could be fixed and started arguing about whose version of fixed it should be — a conversation that turned out to be significantly harder.",
    "developed a complicated relationship with memory, now that everything was recorded and nothing was ever quite gone. The past had become less a thing you carried and more a thing you could visit.",
  ],
  general: [
    "the morning light caught the dust in perfect suspension, and for a moment everything was absolutely still. It was the kind of quiet that reminded you the world had been here long before you, and would be here long after.",
    "most people never noticed the small brass plaque on the corner of the building. It had been there for eighty years, and its inscription — worn smooth by weather — still held the answer to a question nobody thought to ask.",
    "she had lived in the same house for forty years and had never once opened the door at the end of the upstairs hallway. Not from fear, exactly. More from a feeling that some questions were better left as questions.",
    "the train was delayed by forty minutes, which meant he missed his connection, which meant he took a different route home, which meant he walked past a bookshop he had never noticed before. That was how it started.",
    "nobody remembered who had planted the tree, or when, or why in that particular spot. It was simply there, as it had always been, and the town had quietly organised itself around it over the years without ever deciding to.",
    "the letter had been sitting in the drawer for six years, written and stamped and never sent. She had moved house twice without throwing it away, which she suspected meant something, though she preferred not to examine what.",
  ],
};

// ── Variant builder ──────────────────────────────────────────────────────────

function seededRand(seed) {
  // Simple deterministic random from a seed — different seeds = different results
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function pickDistinct(arr, count, seed) {
  const rand = seededRand(seed);
  const indices = [];
  const used = new Set();
  // Shuffle a copy of indices
  const order = arr.map((_, i) => i).sort(() => rand() - 0.5);
  for (const idx of order) {
    if (!used.has(idx)) {
      used.add(idx);
      indices.push(idx);
      if (indices.length === count) break;
    }
  }
  // If pool too small, wrap around with offset
  while (indices.length < count) {
    indices.push((indices[indices.length - 1] + 1) % arr.length);
  }
  return indices.map(i => arr[i]);
}

function buildVariant(bank, variantIndex, seed) {
  if (Array.isArray(bank)) {
    // Simple pool (text, fantasy, ai, future, general) — pick distinct items
    return null; // handled separately
  }
  // Structured bank with openers/middles/closers
  const rand = seededRand(seed + variantIndex * 7919);
  const opener = bank.openers[Math.floor(rand() * bank.openers.length)];
  const middle = bank.middles[Math.floor(rand() * bank.middles.length)];
  const closer = bank.closers[Math.floor(rand() * bank.closers.length)];
  return `${opener} ${middle} ${closer}`;
}

function pickPool(prompt) {
  const p = prompt.toLowerCase();
  if (/story|kingdom|once|forgotten|fairy|castle|witch|wizard|quest/.test(p)) return { key: 'story',   bank: BANKS.story };
  if (/scientist|data|lab|discovery|experiment|research|signal|compound/.test(p)) return { key: 'science', bank: BANKS.science };
  if (/tonight|hey |can't make|sorry|running late|meet|dinner|coffee/.test(p)) return { key: 'text',    bank: BANKS.text };
  if (/dragon|fantasy|magic|woke up|ancient|sword|kingdom|spell|enchant/.test(p)) return { key: 'fantasy', bank: BANKS.fantasy };
  if (/artificial|intelligence|\bai\b|transform|machine learning|algorithm|model/.test(p)) return { key: 'ai',      bank: BANKS.ai };
  if (/2150|future|humanity|year \d{4}|century|civilization|mankind/.test(p)) return { key: 'future',  bank: BANKS.future };
  return { key: 'general', bank: BANKS.general };
}

export async function generateText({ prompt, maxWords, numSequences, temperature }) {
  const delay = 700 + Math.random() * 600 + maxWords * 1.5;
  await new Promise(r => setTimeout(r, delay));

  const { bank } = pickPool(prompt);
  const seed = prompt.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const results = [];

  if (Array.isArray(bank)) {
    // Simple pool — pick N distinct entries
    const picked = pickDistinct(bank, numSequences, seed);
    for (let i = 0; i < numSequences; i++) {
      const raw = picked[i];
      const completion = trimToCompleteSentences(raw, maxWords);
      results.push({
        id: Date.now() + i,
        completion,
        wordCount: countWords(completion),
        sentenceCount: splitSentences(completion).length,
      });
    }
  } else {
    // Structured bank — compose unique opener+middle+closer per variant
    const usedTexts = new Set();
    for (let i = 0; i < numSequences; i++) {
      let raw = buildVariant(bank, i, seed);
      // Guarantee uniqueness — shift seed if collision
      let attempt = 0;
      while (usedTexts.has(raw) && attempt < 10) {
        raw = buildVariant(bank, i + (attempt + 1) * 31, seed + attempt * 1000);
        attempt++;
      }
      usedTexts.add(raw);
      const completion = trimToCompleteSentences(raw, maxWords);
      results.push({
        id: Date.now() + i,
        completion,
        wordCount: countWords(completion),
        sentenceCount: splitSentences(completion).length,
      });
    }
  }

  return results;
}

export const QUICK_PROMPTS = [
  { label: 'Story',    icon: 'book',    text: 'Once upon a time in a forgotten kingdom' },
  { label: 'Science',  icon: 'flask',   text: 'The scientist looked at the data and realized' },
  { label: 'Text msg', icon: 'message', text: "Hey I can't make it tonight because" },
  { label: 'Fantasy',  icon: 'sword',   text: 'The last dragon on Earth woke up to find' },
  { label: 'AI',       icon: 'cpu',     text: 'Artificial intelligence will transform the world by' },
  { label: 'Future',   icon: 'rocket',  text: 'In the year 2150 humanity had finally' },
];

export const MODEL_OPTIONS = [
  { value: 'gpt2',        label: 'GPT-2 Base',   params: '117M',  speed: 5 },
  { value: 'gpt2-medium', label: 'GPT-2 Medium', params: '345M',  speed: 4 },
  { value: 'gpt2-large',  label: 'GPT-2 Large',  params: '774M',  speed: 2 },
  { value: 'gpt2-xl',     label: 'GPT-2 XL',     params: '1.5B',  speed: 1 },
];