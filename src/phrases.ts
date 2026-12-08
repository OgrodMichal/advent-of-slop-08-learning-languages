export interface Phrase {
  kana: string;
  romaji: string;
  /** What it means, in the tone it is actually said. */
  meaning: string;
  /** How the meme uses it. */
  vibe: string;
  /** Anime and speaker; absent for stock phrases with no single source. */
  source?: string;
  /** True when the origin was confirmed by a web search, false when it is from memory. */
  checked: boolean;
}

export const phrases: Phrase[] = [
  // Lines tied to one anime
  { kana: "お前はもう死んでいる", romaji: "omae wa mou shindeiru", meaning: "You are already dead.", vibe: "Said calmly to someone who has not noticed they lost yet.", source: "Fist of the North Star, Kenshiro", checked: true },
  { kana: "何？！", romaji: "nani?!", meaning: "WHAT?!", vibe: "The doomed reply to \"omae wa mou shindeiru\"; any over-the-top shock.", source: "Fist of the North Star", checked: true },
  { kana: "やれやれだぜ", romaji: "yare yare daze", meaning: "Good grief. / What a pain.", vibe: "Bored, too-cool exasperation, hand on the cap.", source: "JoJo's Bizarre Adventure, Jotaro", checked: true },
  { kana: "無駄無駄無駄", romaji: "muda muda muda", meaning: "Useless, useless, useless!", vibe: "Shouted once per punch: everything you do is pointless.", source: "JoJo's Bizarre Adventure, Dio", checked: true },
  { kana: "時よ止まれ", romaji: "toki yo tomare", meaning: "Time, stop!", vibe: "Follows \"Za Waarudo!\"; for moments when everything freezes.", source: "JoJo's Bizarre Adventure, Dio", checked: false },
  { kana: "このディオだ", romaji: "kono Dio da", meaning: "It was me, Dio!", vibe: "Smugly revealing you were behind it all along.", source: "JoJo's Bizarre Adventure, Dio", checked: true },
  { kana: "逃げるんだよ", romaji: "nigerundayo", meaning: "We run away!", vibe: "The secret final technique: sprinting off at full speed.", source: "JoJo's Bizarre Adventure, Joseph", checked: false },
  { kana: "だが断る", romaji: "daga kotowaru", meaning: "But I refuse.", vibe: "Turning down a tempting offer purely out of pride.", source: "JoJo's Bizarre Adventure, Rohan Kishibe", checked: true },
  { kana: "だってばよ", romaji: "dattebayo", meaning: "…I'm telling you! (dubbed \"Believe it!\")", vibe: "Loud, bratty sentence ender; instantly marks you as Naruto.", source: "Naruto", checked: true },
  { kana: "めんどくせー", romaji: "mendokusee", meaning: "What a drag.", vibe: "Cannot be bothered, about anything, ever.", source: "Naruto, Shikamaru", checked: false },
  { kana: "計画通り", romaji: "keikaku doori", meaning: "Just as planned.", vibe: "Evil grin; fansub fame as \"just according to keikaku\".", source: "Death Note, Light Yagami", checked: true },
  { kana: "お可愛いこと", romaji: "o kawaii koto", meaning: "Oh, how cute.", vibe: "Icy, looking-down-on-you condescension, not a compliment.", source: "Kaguya-sama: Love Is War, Kaguya", checked: true },
  { kana: "何それ", romaji: "nani sore", meaning: "What the hell is that?", vibe: "Flat, baffled disgust.", source: "Kill la Kill, Nonon", checked: true },
  { kana: "心臓を捧げよ", romaji: "shinzou wo sasageyo", meaning: "Offer up your hearts!", vibe: "Fist on chest, marching to certain death.", source: "Attack on Titan", checked: true },
  { kana: "戦え", romaji: "tatakae", meaning: "Fight.", vibe: "Muttered at a mirror, repeatedly, unhinged.", source: "Attack on Titan, Eren", checked: false },
  { kana: "卍解", romaji: "bankai", meaning: "Final release.", vibe: "Announcing you are about to stop holding back.", source: "Bleach", checked: false },
  { kana: "領域展開", romaji: "ryouiki tenkai", meaning: "Domain expansion.", vibe: "Hand sign, then the fight is on your terms.", source: "Jujutsu Kaisen", checked: true },
  { kana: "海賊王におれはなる", romaji: "kaizoku ou ni ore wa naru", meaning: "I'm gonna be King of the Pirates!", vibe: "Shouting your life goal at the horizon.", source: "One Piece, Luffy", checked: false },
  { kana: "逃げちゃダメだ", romaji: "nigecha dame da", meaning: "I mustn't run away.", vibe: "Chanted under your breath while very much wanting to run.", source: "Neon Genesis Evangelion, Shinji", checked: true },
  { kana: "気持ち悪い", romaji: "kimochi warui", meaning: "Disgusting. / You make me sick.", vibe: "The most crushing last line in anime.", source: "The End of Evangelion, Asuka", checked: true },
  { kana: "私、気になります", romaji: "watashi, ki ni narimasu", meaning: "I can't stop wondering!", vibe: "Sparkling eyes that leave you no choice but to investigate.", source: "Hyouka, Chitanda", checked: false },
  { kana: "わくわく", romaji: "waku waku", meaning: "So excited!", vibe: "Small child thrilled by something dangerous.", source: "Spy × Family, Anya", checked: false },
  { kana: "月に代わっておしおきよ", romaji: "tsuki ni kawatte oshioki yo", meaning: "In the name of the Moon, I'll punish you!", vibe: "Magical-girl pose before the beating.", source: "Sailor Moon", checked: true },
  { kana: "真実はいつもひとつ", romaji: "shinjitsu wa itsumo hitotsu", meaning: "There is always only one truth!", vibe: "Finger point at the culprit.", source: "Detective Conan", checked: false },
  { kana: "うるさいうるさいうるさい", romaji: "urusai urusai urusai", meaning: "Shut up, shut up, shut up!", vibe: "Flustered tsundere losing an argument.", source: "Shakugan no Shana, Shana", checked: false },
  { kana: "パドルパドル", romaji: "padoru padoru", meaning: "Paddle, paddle (probably just a nonsense rhyme).", vibe: "Tiny Santa Nero's off-key Jingle Bells; every December.", source: "Fate/Extra, Nero Claudius", checked: true },

  // Stock phrases with no single source
  { kana: "ちょっと待って", romaji: "chotto matte", meaning: "Wait a sec!", vibe: "Flailing after someone who is already leaving.", checked: true },
  { kana: "やめてください", romaji: "yamete kudasai", meaning: "Please stop…", vibe: "The breathy hentai plea, half-meant at best; said to be lewd on purpose.", checked: true },
  { kana: "やめろ", romaji: "yamero", meaning: "Stop it!", vibe: "Desperate scream as someone does the unforgivable thing anyway.", checked: true },
  { kana: "あらあら", romaji: "ara ara", meaning: "Oh my~ / Well, well~", vibe: "Flirty older woman amused by a flustered younger guy.", checked: true },
  { kana: "ばか", romaji: "baka", meaning: "Idiot!", vibe: "Tsundere blushing: \"it's not like I like you or anything\".", checked: true },
  { kana: "先輩", romaji: "senpai", meaning: "Upperclassman / senior", vibe: "The crush who never notices you.", checked: true },
  { kana: "お兄ちゃん", romaji: "onii-chan", meaning: "Big bro~", vibe: "Sugary little-sister voice, played for exactly the creepiness you think.", checked: false },
  { kana: "すごい", romaji: "sugoi", meaning: "Whoa, amazing!", vibe: "Wide-eyed crowd reaction to any power-up.", checked: true },
  { kana: "可愛い", romaji: "kawaii", meaning: "So cute!", vibe: "Squealed, usually stretched to kawaiiii.", checked: false },
  { kana: "やばい", romaji: "yabai", meaning: "Oh crap. / That's insane.", vibe: "Works for both disaster and awe.", checked: false },
  { kana: "なるほど", romaji: "naruhodo", meaning: "I see…", vibe: "Nodding wisely, with or without understanding.", checked: false },
  { kana: "まさか", romaji: "masaka", meaning: "It can't be…!", vibe: "The villain realising the plan just failed.", checked: false },
  { kana: "嘘", romaji: "uso", meaning: "No way… (literally \"lie\")", vibe: "Whispered denial of what you just saw.", checked: false },
  { kana: "大丈夫", romaji: "daijoubu", meaning: "I'm fine. / You okay?", vibe: "Said while visibly not fine.", checked: false },
  { kana: "頑張って", romaji: "ganbatte", meaning: "Do your best! / You got this!", vibe: "Cheering from the sidelines.", checked: false },
  { kana: "いただきます", romaji: "itadakimasu", meaning: "Thanks for the food! / Let's eat!", vibe: "Hands together before demolishing a meal.", checked: false },
  { kana: "許さない", romaji: "yurusanai", meaning: "I'll never forgive you!", vibe: "Shonen hero, shaking with rage, about to power up.", checked: false },
  { kana: "貴様", romaji: "kisama", meaning: "You bastard.", vibe: "How rivals and villains say \"you\".", checked: false },
  { kana: "だめ", romaji: "dame", meaning: "No! / Don't!", vibe: "Arms crossed in an X.", checked: false },
  { kana: "やった", romaji: "yatta", meaning: "I did it! / Yes!", vibe: "Fist-pump victory.", checked: false },
];
