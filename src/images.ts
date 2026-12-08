/**
 * Picture shown with a phrase once it is answered, keyed by the phrase's romaji. The files in public/img are
 * frames of the scene, taken from YouTube clip thumbnails; see the README.
 */
const images: Record<string, string> = {
  'omae wa mou shindeiru': 'kenshiro.jpg',
  'nani?!': 'nani.jpg',
  'yare yare daze': 'jotaro.jpg',
  'muda muda muda': 'muda.jpg',
  'toki yo tomare': 'toki.jpg',
  'kono Dio da': 'konodio.jpg',
  nigerundayo: 'joseph.jpg',
  'daga kotowaru': 'rohan.jpg',
  dattebayo: 'naruto.jpg',
  mendokusee: 'shikamaru.jpg',
  'keikaku doori': 'light.jpg',
  'o kawaii koto': 'kaguya.jpg',
  'nani sore': 'nonon.jpg',
  'shinzou wo sasageyo': 'sasageyo.jpg',
  tatakae: 'tatakae.jpg',
  bankai: 'bankai.jpg',
  'ryouiki tenkai': 'gojo.jpg',
  'kaizoku ou ni ore wa naru': 'luffy.jpg',
  'nigecha dame da': 'shinji.jpg',
  'kimochi warui': 'asuka.jpg',
  'watashi, ki ni narimasu': 'chitanda.jpg',
  'waku waku': 'anya.jpg',
  'tsuki ni kawatte oshioki yo': 'sailormoon.jpg',
  'shinjitsu wa itsumo hitotsu': 'conan.jpg',
  'urusai urusai urusai': 'shana.jpg',
  'padoru padoru': 'padoru.jpg',
  yamero: 'lelouch.jpg',
  'ara ara': 'ara.jpg',
  'onii-chan': 'onii.jpg',
  masaka: 'masaka.jpg',
  ganbatte: 'ganbatte.jpg',
  yatta: 'yatta.jpg',
  daijoubu: 'daijoubu.jpg',
  baka: 'baka.jpg',
  senpai: 'senpai.jpg',
  sugoi: 'sugoi.jpg',
  kawaii: 'kawaii.jpg',
  yabai: 'yabai.jpg',
  naruhodo: 'naruhodo.jpg',
  uso: 'uso.jpg',
  itadakimasu: 'itadakimasu.jpg',
  yurusanai: 'yurusanai.jpg',
  kisama: 'kisama.jpg',
  'chotto matte': 'chotto.jpg',
  'yamete kudasai': 'yamete.jpg',
  dame: 'dame.jpg',
};

/** Who is pictured, for the stock phrases that belong to no single anime. */
const pictured: Record<string, string> = {
  yamero: 'Lelouch and Suzaku, Code Geass',
  'ara ara': 'Kurumi, Date A Live',
  'onii-chan': 'Umaru, Himouto! Umaru-chan',
  ganbatte: "Komi, Komi Can't Communicate",
  yatta: 'Uraraka, My Hero Academia',
  daijoubu: 'Hange, Attack on Titan',
  'chotto matte': 'Zoro, One Piece',
  masaka: "Diavolo, JoJo's Bizarre Adventure: Golden Wind",
  itadakimasu: 'Miri, Buddy Daddies',
  dame: 'Francesca, Fate/strange Fake',
  baka: "Taiga and Ryuuji, Toradora!",
  senpai: "Nagatoro, Don't Toy with Me, Miss Nagatoro",
  sugoi: "Serval, Kemono Friends",
  kawaii: "Kanna, Miss Kobayashi's Dragon Maid",
  yabai: "Yamada, The Dangers in My Heart",
  naruhodo: "Phoenix Wright (Naruhodou in Japanese), Ace Attorney",
  uso: "Rena, Higurashi: When They Cry",
  yurusanai: "Tanjiro, Demon Slayer",
  kisama: "Vegeta, Dragon Ball Z",
  'yamete kudasai': "Zenitsu, Demon Slayer",
};

export function picturedIn(romaji: string): string | null {
  return pictured[romaji] ?? null;
}

export function imageFor(romaji: string): string | null {
  const file = images[romaji];
  return file === undefined ? null : `./img/${file}`;
}
