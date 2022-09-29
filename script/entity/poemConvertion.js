/**
 * BigNumber大数计算库
 * a = a.div(1) // 除以
 * a = a.modulo(3) // 取余
 * a = a.minus(0.1)// 减去
 * a = a.multipliedBy(3)// 乘法
 * a = a.plus(3)// 加法
 * */
const BigNumber = require('bignumber.js');
/**
 * DECIMAL_PLACES 设置有效小数位, 默认20, 在部分极限计算情况下会丢失精度自动进位, 故直接设置9999让其安然计算
 */
BigNumber.config({ DECIMAL_PLACES: 9999 })
/**
 * 求组和
 */
Array.prototype.product = function() {
    return this.reduce((t, v) => {
        const bigT = new BigNumber(t)
        const bigV = new BigNumber(v)
        return bigT.multipliedBy(bigV).toFixed()
    }, 1)
}
/**
 * 相关配置
 */
const { SPLIT_CHAR, WORD_DATA_NAME } = require("../config");
/**
 * 诗转换类
 */
class poemConvertion {
    constructor() {
        const charsByPinyin = require(`../data/${WORD_DATA_NAME}`);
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
        let realCnNum = allCnChar.map(o => o.length) // 该发音所有可能汉字组
        // const cnNumArr = allCnChar.map(p => 0)
        const pyCharNum = this.revertToNum(poemPyCharArr.join('')) // 拼音排序编号
        const maxIndexArr = realCnNum.map(len => len - 1) // 最大组索引
        const maxCnCharNum = this.indexArrToBignumber(maxIndexArr, realCnNum) // 同音文最大编号
        const cnCharNum = this.indexArrToBignumber(maxIndexArr, realCnNum) // 原文同音排序编号
        console.log(`组最大索引: ${maxIndexArr}`)
        console.log(`转换为编号: ${cnCharNum}`)
        return `${pyCharNum}-${cnCharNum}`
    }
    /**
     * 将索引数组转换为对应的编号
     * @param {Number, String} num 
     */
    indexArrToBignumber(arr, maxArr) {
        // 生成数组完成
        let sort = new BigNumber(0)
        // 根据数组反推序号
        arr.forEach((_, k) => {
            const v = new BigNumber(_)
            const radix = maxArr.filter((_, i) => i > k).product()
            sort = sort.plus(v.multipliedBy(radix))
        })
        return sort.toFixed()
    }
    /**
     * 将对应的编号转换为索引数组
     * @param {String} num 
     */
    bignumberToIndexArr(num, maxArr) {
        const r = []
        // 根据序号生成数组
        let t = new BigNumber(`${num}`)
        maxArr.forEach((_, k) => {
            const radix = maxArr.filter((_, i) => i > k).product()
            const v = t.div(radix).integerValue(BigNumber.ROUND_DOWN)
            t = t.minus(v.multipliedBy(radix))
            r.push(v.toFixed())
        })
        return r
    }
    /**
     * 将编号转换成具体发音
     * @param {Number, String} num 
     */
    transfer(num) {
        console.log(num)
        let pynum = null
        let cnnum = null
        if (num.indexOf('-')) {
            const tmp = num.split('-')
            pynum = tmp[0]
            cnnum = tmp[1]
        }
        const pyArr = this.transferToPinyin(pynum)
        const allCnChar = this.revertPinYinToAllCnChar(pyArr)
        const realCnNum = allCnChar.map(o => o.length) // 该发音所有可能汉字组
        const maxIndexArr = realCnNum.map(len => len - 1)
        cnnum = this.indexArrToBignumber(maxIndexArr, realCnNum) // 原文同音排序编号
        const indexArr = this.bignumberToIndexArr(cnnum, realCnNum) // 同音文最大编号
        console.log(`准转为拼音: ${pyArr}`)
        // console.log(`所有字组为: ${''}`, allCnChar)
        console.log(`组最大索引: ${maxIndexArr}`)
        console.log(`当前诗索引: ${indexArr}`)
        console.log(allCnChar.map((_, k) => _[indexArr[k]]))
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
        return arr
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
     * @param {Array} pyarr ['bai','ri','yi','shan','jin','，','huang','he','ru','hai','liu','。','yu','qiong','qian','li','mu','，','geng','shang','yi','ceng','lou','。']
     */
    revertPinYinToAllCnChar(pyarr) {
        const result = []
        pyarr.forEach(p => {
            result.push(this.charsByPinyin[p])
        })
        return result
    }
}
module.exports = poemConvertion