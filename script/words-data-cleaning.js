const { WORD_DATA_NAME } = require("../config");
// 带声调字符。
const PHONETIC_SYMBOL = {
    "ā": "a",
    "á": "a",
    "ǎ": "a",
    "à": "a",
    "ē": "e",
    "é": "e",
    "ě": "e",
    "è": "e",
    "ō": "o",
    "ó": "o",
    "ǒ": "o",
    "ò": "o",
    "ī": "i",
    "í": "i",
    "ǐ": "i",
    "ì": "i",
    "ū": "u",
    "ú": "u",
    "ǔ": "u",
    "ù": "u",
    "ü": "v",
    "ǘ": "v",
    "ǚ": "v",
    "ǜ": "v",
    "ń": "n",
    "ň": "n",
    "": "m",
    'ɡ': 'g',
    '0': '',
    '1': '',
};
const words = require('./data/word.json')
const fs = require("fs");
let cutwords = words.map(o => ({ word: o.word, pinyin: o.pinyin }))
cutwords.forEach(o => {
    let t = o.pinyin
    for (let tt in t) {
        const v = PHONETIC_SYMBOL[t[tt]]
        if (v === '' || v) {
            t = t.replace(t[tt], v)
        }
    }
    o.pinyinLetter = t
})
const test = [...new Set(cutwords.map(o => o.pl).filter(o => !/^[a-z]+$/.test(o)))]
if (test.length > 0) {
    console.error(test)
    throw new Error('发现未处理的拼音字符')
}
const wordsForPinyin = {}
cutwords.forEach(o => {
    if (wordsForPinyin[o.pinyinLetter]) {
        wordsForPinyin[o.pinyinLetter].push(o)
    } else {
        wordsForPinyin[o.pinyinLetter] = [o]
    }
})
for (let k in wordsForPinyin) {
    wordsForPinyin[k] = wordsForPinyin[k].sort((a, b) => {
        let bool = a.pinyin.localeCompare(b.pinyin)
        if (bool === 0) {
            bool = a.word.localeCompare(b.word)
        }
        return bool
    })
}
console.log(wordsForPinyin)
fs.writeFileSync(`./data/${WORD_DATA_NAME}`, JSON.stringify(wordsForPinyin), 'utf8');