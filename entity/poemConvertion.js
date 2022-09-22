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
 * 诗转换类
 */
class poemConvertion {
    constructor(chars) {
        // //初始化的64进制字符串，字符串长度就是进制，从左到右，0对应数值0，最后一个字符~对应数值63
        // chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-~';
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
module.exports = poemConvertion