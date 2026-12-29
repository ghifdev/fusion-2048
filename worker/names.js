// Tidies a typed name, and says no to rude ones
const NAME = 16;
// Refused anywhere inside a name
const ANYWHERE = ['fuck', 'nigger', 'nigga', 'faggot', 'bitch', 'whore', 'hitler', 'kontol', 'memek', 'ngentot', 'jancok', 'bangsat', 'pornhub', 'asshole', 'bullshit'];
// Refused only as a whole word, as they also sit inside innocent ones, like Dickens or Scunthorpe
const WORD = ['cunt', 'fag', 'dick', 'cock', 'penis', 'vagina', 'pussy', 'tits', 'cum', 'slut', 'rape', 'rapist', 'nazi', 'kike', 'spic', 'chink', 'retard', 'tranny', 'shit', 'porn', 'sex', 'anjing', 'puki', 'pepek'];
const LEET = { 0:'o', 1:'i', 3:'e', 4:'a', 5:'s', 7:'t', '@':'a', $:'s', '!':'i' };
export const tidy = x => String(x ?? '').toWellFormed().normalize('NFKC').replace(/[\p{C}\p{Zl}\p{Zp}]|\p{M}{3,}/gu, '').replace(/\s+/g, ' ').trim().slice(0, NAME).toWellFormed().replace(/\uFFFD/g, '').trim();
export function rude(name) {
  const plain = name.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[013457@$!]/g, c => LEET[c]);
  const words = plain.split(/[^\p{L}]+/u).filter(Boolean), all = words.join('');
  const forms = x => [x, x.replace(/(.)\1{2,}/gu, '$1'), x.replace(/(.)\1{2,}/gu, '$1$1')]; // fuuuck
  return forms(all).some(x => ANYWHERE.some(w => x.includes(w))) || [...words, all].flatMap(forms).some(w => WORD.includes(w));
}
