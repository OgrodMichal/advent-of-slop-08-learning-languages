# Guess the Meme: anime Japanese

Day 8 of [Advent of AI Slop](https://advent-of-slop.quesma.com/day/8/), "Learning languages": a quiz that teaches
Japanese through the anime lines that became memes. Each card shows a phrase in kana and romaji; you guess what it
really means or which anime it came from, then get the meaning, how the meme uses it, and the source.

Live: https://ogrodmichal.github.io/advent-of-slop-08-learning-languages/

- Rounds of 10 phrases out of 46, with keyboard shortcuts (1 to 4) and a rank at the end.
- Three writing modes: kana with romaji, kana only, romaji only (the hidden half appears on tap).
- Pronunciation as recorded clips in anime-style voices, one per phrase, with a voice and mood that fits the line.
- A phrasebook listing every phrase.

## Sources

Pictures in `public/img` are frames of the scenes, taken from the thumbnails of these YouTube clips; the shows and
characters belong to their respective owners:
[omae wa mou shindeiru](https://www.youtube.com/watch?v=BEclRxnXXXQ),
[nani?!](https://www.youtube.com/watch?v=dNQs_Bef_V8),
[yare yare daze](https://www.youtube.com/watch?v=yWDAw2nsIjw),
[muda muda muda](https://www.youtube.com/watch?v=WCi_s-vKNBI),
[toki yo tomare](https://www.youtube.com/watch?v=NRBqnKjJ8AE),
[kono Dio da](https://www.youtube.com/watch?v=wLoRiTk-awo),
[nigerundayo](https://www.youtube.com/watch?v=1pZrptrfUZY),
[daga kotowaru](https://www.youtube.com/watch?v=QQ80PbfYwtU),
[dattebayo](https://www.youtube.com/watch?v=h7QS9a6QK-4),
[mendokusee](https://www.youtube.com/watch?v=3oZpMZQxdFo),
[keikaku doori](https://www.youtube.com/watch?v=UENxZiDpPFA),
[o kawaii koto](https://www.youtube.com/watch?v=k0H6YKupoYw),
[nani sore](https://www.youtube.com/watch?v=cx0Lyhm-aSc),
[shinzou wo sasageyo](https://www.youtube.com/watch?v=jIJP86U7F34),
[tatakae](https://www.youtube.com/watch?v=FerCuo7npg0),
[bankai](https://www.youtube.com/watch?v=IS6WAGKGz4Q),
[ryouiki tenkai](https://www.youtube.com/watch?v=EbeJLZCu9FY),
[kimochi warui](https://www.youtube.com/watch?v=9BhqoSajnPI),
[watashi, ki ni narimasu](https://www.youtube.com/watch?v=m30Y4ZSMSyQ),
[waku waku](https://www.youtube.com/watch?v=T4-CocPYV7E),
[tsuki ni kawatte oshioki yo](https://www.youtube.com/watch?v=sbFRR_wA3ys),
[shinjitsu wa itsumo hitotsu](https://www.youtube.com/watch?v=il6QbnoqoW4),
[urusai urusai urusai](https://www.youtube.com/watch?v=nK8r45bZfTY),
[padoru padoru](https://www.youtube.com/watch?v=dQ_d_VKrFgM),
[kaizoku ou ni ore wa naru](https://www.youtube.com/watch?v=QpRyiTDJyuM),
[nigecha dame da](https://www.youtube.com/watch?v=Csg8lrCMYrQ),
[ara ara](https://www.youtube.com/watch?v=GEX6V57GV8w),
[onii-chan](https://www.youtube.com/watch?v=Yr1ZBTXlRFY),
[masaka](https://www.youtube.com/watch?v=Q6Au-x90AWU),
[ganbatte](https://www.youtube.com/watch?v=tMkthFJjvwM),
[yatta](https://www.youtube.com/watch?v=dnZZUV3038w),
[daijoubu](https://www.youtube.com/watch?v=HrqT0muITW8),
[yamero](https://www.youtube.com/watch?v=UUo02MHn51E),
[baka](https://www.youtube.com/watch?v=ypfwi2rgejY),
[senpai](https://www.youtube.com/watch?v=5gJ34k7Oy5c),
[sugoi](https://www.youtube.com/watch?v=6BA0zcd7bbg),
[kawaii](https://www.youtube.com/watch?v=5LUe7cYJ3P0),
[yabai](https://www.youtube.com/watch?v=a_lG9SFhcJc),
[naruhodo](https://www.youtube.com/watch?v=4dwFIyndnNs),
[uso](https://www.youtube.com/watch?v=YeMJd6SQ-eM),
[itadakimasu](https://www.youtube.com/watch?v=yO7pJ8chElw),
[yurusanai](https://www.youtube.com/watch?v=UVocHUqVQMQ),
[kisama](https://www.youtube.com/watch?v=LzHaHLdpOVI),
[chotto matte](https://www.youtube.com/watch?v=FWyux-u954E),
[yamete kudasai](https://www.youtube.com/watch?v=mh0TMHd7u8A),
[dame](https://www.youtube.com/watch?v=QxM30bvogcg).

The audio clips in `public/audio` were generated with [VOICEVOX](https://voicevox.hiroshiba.jp/) by `scripts/tts.py`.
Voices: VOICEVOX:四国めたん, VOICEVOX:ずんだもん, VOICEVOX:青山龍星, VOICEVOX:白上虎太郎.

The phrase list in `src/phrases.ts` was put together by hand; origins
were checked against these where possible, and the entries marked `checked: false` come from the model's memory:

- [Know Your Meme](https://knowyourmeme.com): [Ara Ara](https://knowyourmeme.com/memes/ara-ara),
  [Padoru](https://knowyourmeme.com/memes/padoru), [Yamero](https://knowyourmeme.com/memes/yamero),
  [Yamet Kudasi](https://knowyourmeme.com/memes/yamet-kudasi), [Nani Sore](https://knowyourmeme.com/memes/nani-sore),
  [Baka](https://knowyourmeme.com/memes/baka), [O Kawaii Koto](https://knowyourmeme.com/memes/o-kawaii-koto)
- [Pixiv encyclopedia: だが断る](https://dic.pixiv.net/a/だが断る), [Padoru](https://dic.pixiv.net/a/Padoru)
- [Japanese with Anime: muda](https://www.japanesewithanime.com/2018/10/jojo-muda-meaning.html)
- [Daily Dot: Omae wa mou shindeiru](https://dailydot.com/memes/omae-wa-mou-shindeiru-meme)
- [TV Tropes: Stock Japanese Phrases](https://tvtropes.org/pmwiki/pmwiki.php/UsefulNotes/StockJapanesePhrases)

## How it was made

Built with Claude Code (model Claude Fable 5.2) in one session: web searches for the phrases and their origins,
then the quiz. Token usage was not recorded.

```sh
pnpm install
pnpm dev      # http://localhost:5173/
pnpm build
```
