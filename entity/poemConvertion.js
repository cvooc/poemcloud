/**
 * BigNumber大数计算库
 * a = a.div(1) // 除以
 * a = a.modulo(3) // 取余
 * a = a.minus(0.1)// 减去
 * a = a.multipliedBy(3)// 乘法
 * a = a.plus(3)// 加法
 * */
const BigNumber = require('bignumber.js');
const { SPLIT_CHAR } = require("../config");
/**
 * 诗转换类
 */
class poemConvertion {
    constructor() {
        const charsByPinyin = require("../data/cut-word.json");
        const charscn = {}
        let charspy = []
        for (let k in charsByPinyin) {
            charsByPinyin[k].forEach(t => {
                charscn[t.word] = t
                charspy.push(t.pinyinLetter)
            })
        }
        charspy = [...new Set(charspy)].sort()
        // 手动加入常用标点符号
        const otherChars = ['，', '。', '；']
        charspy.push(...otherChars)
        otherChars.map(c => ({ "word": c, "pinyin": c, "pinyinLetter": c })).forEach(co => {
            charscn[co.word] = co
            charsByPinyin[co.word] = [co]
        })
        charspy = charspy.map(p => `${SPLIT_CHAR}${p}`)
        // //初始化的64进制字符串，字符串长度就是进制，从左到右，0对应数值0，最后一个字符~对应数值63
        // charspy = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-~';
        this.chars = charspy;
        this.charsByPinyin = charsByPinyin;
        this.charscn = charscn;
        this.RADIX = charspy.length;
        this.map = new Map();
        for (let i = 0; i < this.RADIX; i++) {
            let c = charspy[i];
            this.map.set(c, i);
        }
    }
    revert(str) {
        const poemCnArr = [...str].map(s => this.charscn[s])
        const poemPyArr = poemCnArr.map(o => o.pinyinLetter)
        const poemPyCharArr = poemPyArr.map(s => `${SPLIT_CHAR}${s}`)
        const allCnChar = this.revertPinYinToAllCnChar(poemPyArr)
        let realCnNum = allCnChar.map(o => o.length).reduce((total, value) => total + value, 0);
        const cnNumArr = allCnChar.map(p => 0)
        console.log(cnNumArr)
        return this.revertToNum(poemPyCharArr.join(''))
    }
    /**
     * 将编号转换成具体发音
     * @param {Number, String} num 
     */
    transferToPinyin(num) {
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
        arr = arr.map(o => o.replace(SPLIT_CHAR, ''))
        return arr.join()
    }
    /**
     * 将字符串转换为具体编号
     * @param {String} str 
     */
    revertToNum(str) {
        str = str + '';
        str = str.trim();
        str = str.split(SPLIT_CHAR).filter(s => s).map(p => `${SPLIT_CHAR}${p}`)
        let num = new BigNumber(0);
        let numarr = []
        let len = str.length;
        let RADIX = this.RADIX;
        for (let i = 0; i < len; i++) {
            let s = str[i];
            // console.log(s)
            let a = new BigNumber(this.map.get(s));
            let pow = new BigNumber(RADIX)
            pow = pow.exponentiatedBy(len - i - 1)
            a = a.multipliedBy(pow)
            num = new BigNumber(num.plus(a))
            numarr.push()
        }
        return num.toFixed();
    }
    /**
     * 转换出拼音对应的所有候选汉字组
     * @param {String} str 
     */
    revertPinYinToAllCnChar(pyarr) {
        const result = []
        pyarr.forEach(p => {
            // console.log(p, this.charsByPinyin[p])
            result.push(this.charsByPinyin[p])
        })
        return result
    }
}
module.exports = poemConvertion