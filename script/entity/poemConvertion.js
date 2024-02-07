/**
 * BigNumber大数计算库
 * a = a.div(1) // 除以
 * a = a.modulo(3) // 取余
 * a = a.minus(0.1)// 减去
 * a = a.multipliedBy(3)// 乘法
 * a = a.plus(3)// 加法
 * */
const BigNumber = require('bignumber.js')
/**
 * DECIMAL_PLACES 设置有效小数位, 默认20, 在部分极限计算情况下会丢失精度自动进位, 故直接设置9999让其安然计算
 */
BigNumber.config({ DECIMAL_PLACES: 9999 })
/**
 * 求组和
 */
Array.prototype.product = function () {
  return this.reduce((t, v) => {
    const bigT = new BigNumber(t)
    const bigV = new BigNumber(v)
    return bigT.multipliedBy(bigV).toFixed()
  }, 1)
}
/**
 * 相关配置
 */
const { SPLIT_CHAR, WORD_DATA_NAME } = require('../config')
// 手动加入常用标点符号
const otherChars = ['，', '。', '；', '！', '？', '《', '》', '：', '、', '“', '”'].map(c => ({ word: c, pinyin: c, pinyinLetter: c }))
/**
 * 诗转换类
 */
class poemConvertion {
  constructor() {
    const charsByPinyin = require(`../data/${WORD_DATA_NAME}`)
    const charscn = {}
    let charspy = []
    for (const k in charsByPinyin) {
      for (const o of charsByPinyin[k]) {
        charscn[o.word] = o
        charspy.push(o.pinyinLetter)
      }
    }
    charspy = [...new Set(charspy)].sort()

    charspy.push(...otherChars.map(o => o.word))
    otherChars.forEach(co => {
      charscn[co.word] = co
      charsByPinyin[co.word] = [co]
    })
    charspy = charspy.map(p => `${SPLIT_CHAR}${p}`)
    this.chars = charspy
    this.charsByPinyin = charsByPinyin
    this.charscn = charscn
    this.RADIX = charspy.length
    this.map = new Map()
    for (let i = 0; i < this.RADIX; i++) {
      const c = charspy[i]
      this.map.set(c, i)
    }
  }
  revert(str) {
    const poemCnArr = [...str].map(s => {
      if (this.charscn[s]) {
        return this.charscn[s]
      } else {
        // throw new Error(`未知的字符: ${s}`)
        console.error(`未知的字符: ${s}`)
        return this.charscn['？']
      }
    })
    const poemPyArr = poemCnArr.map(o => o.pinyinLetter)
    const poemPyCharArr = poemPyArr.map(s => `${SPLIT_CHAR}${s}`)
    const allCnChar = this.revertPinYinToAllCnChar(poemPyArr) // 该发音所有可能汉字组
    const realCnNum = allCnChar.map(o => o.length)
    const pyCharNum = this.revertToNum(poemPyCharArr) // 拼音排序编号
    const indexArr = poemCnArr.map((ho, i) => allCnChar[i].map(o => o.word).indexOf(ho.word))
    const maxIndexArr = realCnNum.map(len => len - 1) // 最大组索引
    const cnCharNum = this.indexArrToBignumber(indexArr, realCnNum) // 原文同音排序编号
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
      const radix = maxArr.slice(k + 1).product()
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
    num = num + ''
    let pynum = null
    let poemNum = null
    if (num.indexOf('-')) {
      const tmp = num.split('-')
      pynum = tmp[0] || 0
      poemNum = tmp[1] || 0
    }
    let startDate = new Date().getTime()
    let endDate = new Date().getTime()
    const pyArr = this.transferToPinyin(pynum)

    endDate = new Date().getTime()
    console.log(`transferToPinyin 耗时: ${endDate - startDate} `)
    startDate = new Date().getTime()

    const allCnChar = this.revertPinYinToAllCnChar(pyArr)

    endDate = new Date().getTime()
    console.log(`revertPinYinToAllCnChar 耗时: ${endDate - startDate} `)
    startDate = new Date().getTime()

    const realCnNum = allCnChar.map(o => o.length) // 该发音所有可能汉字组

    endDate = new Date().getTime()
    console.log(`allCnChar.map 耗时: ${endDate - startDate} `)
    startDate = new Date().getTime()

    const indexArr = this.bignumberToIndexArr(poemNum, realCnNum) // 同音文最大编号
    console.log(`bignumberToIndexArr poemNum: ${poemNum} realCnNum: ${realCnNum} indexArr: ${indexArr}`)
    endDate = new Date().getTime()
    console.log(`bignumberToIndexArr 耗时: ${endDate - startDate} `)
    startDate = new Date().getTime()

    const maxIndexArr = realCnNum.map(len => `${len - 1}`)
    const maxPoemNum = this.indexArrToBignumber(maxIndexArr, realCnNum) // 原文同音排序编号
    console.log(`indexArrToBignumber maxIndexArr: ${maxIndexArr} realCnNum: ${realCnNum} maxPoemNum: ${maxPoemNum}`)
    endDate = new Date().getTime()
    console.log(`indexArrToBignumber 耗时: ${endDate - startDate} `)
    const poemWordArr = allCnChar.map((_, k) => _[indexArr[k]])
    startDate = new Date().getTime()

    return { allCnChar, maxIndexArr, indexArr, maxPoemNum, poemNum, poem: poemWordArr }
  }
  /**
   * 将编号转换成具体发音
   * @param {Number, String} num
   */
  transferToPinyin(num) {
    let a = new BigNumber(num) //把字符串变成数字
    const arr = []
    const RADIX = this.RADIX
    while (a > 0) {
      let tmp = a.modulo(RADIX)
      let c = this.chars[tmp]
      // console.log(`汉字: ${c} 编号: ${tmp}`)
      arr.unshift(c)
      a = a.div(RADIX).integerValue(BigNumber.ROUND_DOWN)
      // a = Math.`trunc`(a.div(RADIX))
    }
    while (arr.length < 20) {
      arr.unshift(this.chars[0])
    }
    return arr.map(o => o.replace(SPLIT_CHAR, ''))
  }
  /**
   * 将字符串转换为具体编号
   * @param {Array} arr
   */
  revertToNum(arr) {
    let num = new BigNumber(0)
    const len = arr.length
    const RADIX = this.RADIX
    for (let i = 0; i < len; i++) {
      const pow = new BigNumber(RADIX).exponentiatedBy(len - i - 1)
      const a = new BigNumber(this.map.get(arr[i])).multipliedBy(pow)
      num = num.plus(a)
    }
    return num.toFixed()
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
