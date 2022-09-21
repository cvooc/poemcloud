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
};
const d = require("./dict-zi");
let py = []
for (let k in d) {
    let p = d[k]
    p.split(',').forEach(t => {
        for (let tt in t) {
            if (PHONETIC_SYMBOL[t[tt]]) {
                t = t.replace(t[tt], PHONETIC_SYMBOL[t[tt]])
            }
        }
        py.push(t)
    })
}
py = [...new Set(py)]
py.sort()
console.log(JSON.stringify(py))
console.log(py.length)
// getNumbers(py, 25);
// console.log(result)
function rp(arr, count) {
    var result = [];
    var cal = function(r, a, c) {
        if (c == 0) {
            result.push(r);
            return;
        }
        for (var i = 0; i < a.length; i++) {
            cal(r.concat(a[i]), a.slice(0, i + 1).concat(a.slice(i + 1)), c - 1);
        }
    };
    cal([], arr, count);
    return result;
}

function run() {
    var r = rp([0, 1, 2], 5);
    console.debug(r);
    console.debug(r.length);
}
// run()
const BigNumber = require('bignumber.js');
/**
 * 十进制和其他进制的相互转换
 */
class MyNumberConvertion {
    constructor(chars) {
        this.chars = chars;
        this.RADIX = chars.length;
        this.map = new Map();
        for (let i = 0; i < this.RADIX; i++) {
            let c = chars[i];
            this.map.set(c, i);
        }
    }
    /**
     * 将十进制数字转换成指定进制
     * @param {Number, String} num 
     */
    transfer(num) {
        let a = new BigNumber(num); //把字符串变成数字
        let arr = [];
        const RADIX = this.RADIX;
        while (a > 0) {
            let tmp = a.modulo(RADIX)
            let c = this.chars[tmp]
            // console.log(`汉字: ${c} 编号: ${tmp}`)
            arr.unshift(c);
            a = a.div(RADIX).integerValue(BigNumber.ROUND_DOWN)
            // a = Math.`trunc`(a.div(RADIX))
        }
        while (arr.length < 20) {
            arr.unshift(this.chars[0]);
        }
        return arr.join('');
    }
    /**
     * 将字符串还原成指定进制
     * @param {String} str 
     */
    revert(str) {
        str = str + '';
        str = str.trim();
        str = str.split(',').filter(s => s).map(p => `,${p}`)
        let num = new BigNumber(0);
        let numarr = []
        let len = str.length;
        let RADIX = this.RADIX;
        for (let i = 0; i < len; i++) {
            let s = str[i];
            let a = new BigNumber(this.map.get(str[i]));
            let pow = new BigNumber(RADIX)
            pow = pow.exponentiatedBy(len - i - 1)
            a = a.multipliedBy(pow)
            num = new BigNumber(num.plus(a))
            numarr.push()
        }
        return num.toFixed();
    }
}
console.log('64进制');
// //初始化的字符串，字符串长度就是进制，从左到右，0对应数值0，最后一个字符~对应数值63
let chars64 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-~';
py = py.map(p => `,${p}`)
chars64 = py
// //初始化转换器
const convertion64 = new MyNumberConvertion(chars64);
// let str64 = '1';
// let num64 = convertion64.transfer(str64); //将数字转换成64进制
// let source64 = convertion64.revert(num64); //将64进制字符还原成原始数据
// console.log(`原始数据：${str64}`);
// console.log(`转换后：${num64}`)
// console.log(`还原后：${source64}`);
const shi = ['bai', 'ri', 'yi', 'shan', 'jin', 'huang', 'he', 'ru', 'hai', 'liu', 'yu', 'qiong', 'qian', 'li', 'mu', 'geng', 'shang', 'yi', 'ceng', 'lou'].map(s => `,${s}`)
// const shi = ['bai', 'ri', 'yi', 'shan', 'jin', 'huang', 'he'].map(s => `,${s}`)
let sourceshi = convertion64.revert(shi);
console.log(`登鹳雀楼-编号：${sourceshi}`);
// sourceshi = new Number(sourceshi).toLocaleString()
console.log(`登鹳雀楼-编号：${sourceshi}`);
let sourceshistr = convertion64.transfer(sourceshi);
console.log(`登鹳雀楼-编号反查：${sourceshistr}`);
// const nj = require('numjs');
// const math = require('mathjs')
// const num = '352543112285244470000000000000000000012340000000451'
// // const num = '3'
// // const nnum = nj.subtract(num,1)
// const nnnum =math.subtract(math.bignumber(num),1)
// console.log(nnnum.toString())
// let a = new BigNumber('100000000000000000000000000000000000000000000000000000000000000000000000000000000');
// a = a.div(1) // 除以
// a = a.modulo(3) // 取余
// a = a.minus(0.1)// 减去
// a = a.multipliedBy(3)// 乘法
// a = a.plus(3)// 加法
for (var i = 0; i < 100; i++) {
    let sourceshistr = convertion64.transfer(i);
    console.log(`诗云-第${i}号诗：${sourceshistr.slice(1)}`);
}
// const shi1 = ['a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a'].map(s => `,${s}`)
// let sourceshi1 = convertion64.revert(shi1);
// console.log(`登鹳雀楼-编号：${sourceshi1}`);
// let sourceshistr1 = convertion64.transfer('9999999999999999999999999999999999999999999999999999');
// console.log(`登鹳雀楼-编号反查：${JSON.stringify(sourceshistr1.split(',').filter(Boolean))} ${sourceshistr1.split(',').filter(Boolean).length}`);
// sourceshistr1 = convertion64.transfer('10000000000000000000000000000000000000000000000000');
// console.log(`登鹳雀楼-编号反查：${JSON.stringify(sourceshistr1.split(',').filter(Boolean))} ${sourceshistr1.split(',').filter(Boolean).length}`);