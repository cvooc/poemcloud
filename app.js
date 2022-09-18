// // var arr = [1, 2, 3];
// // // 临时变量，用于输出
// var temp = [];

// function n(arr) {
//     for (var i = 0; i < arr.length; i++) {
//         // 插入第i个值
//         temp.push(arr[i]);
//         // 复制数组
//         var copy = arr.slice();
//         // 删除复制数组中的第i个值，用于递归
//         copy.splice(i, 1);
//         if (copy.length == 0) {
//             // 如果复制数组长度为0了，则打印变量
//             console.log(temp);
//         } else {
//             // 否则进行递归
//             n(copy);
//         }
//         // 递归完了之后删除最后一个元素，保证下一次插入的时候没有上一次的元素
//         temp.pop();
//     }
//     console.log(temp)
// }
// const fs = require("fs");
// //同步的写入
// // var data = fs.readFileSync("./results.txt");
// // console.log("文件读取完成");
// // //同步的写入
// // fs.writeFileSync("./public/1.log",str);
// // //同步的追加
// /**
//  * 
//  * @param {*} source 源数组
//  * @param {*} count 要取出多少项
//  * @param {*} isPermutation 是否使用排列的方式
//  * @return {any[]} 所有排列组合,格式为 [ [1,2], [1,3]] ...
//  */
// function getNumbers(source, count, isPermutation = true) {
//     //如果只取一位，返回数组中的所有项，例如 [ [1], [2], [3] ]
//     let currentList = source.map((item) => [item]);
//     if (count === 1) {
//         return currentList;
//     }
//     let result = [];
//     //取出第一项后，再取出后面count - 1 项的排列组合，并把第一项的所有可能（currentList）和 后面count-1项所有可能交叉组合
//     for (let i = 0; i < currentList.length; i++) {
//         let current = currentList[i];
//         //如果是排列的方式，在取count-1时，源数组中排除当前项
//         let children = [];
//         if (isPermutation) {
//             children = getNumbers(source.filter(item => item !== current[0]), count - 1, isPermutation);
//         }
//         //如果是组合的方法，在取count-1时，源数组只使用当前项之后的
//         else {
//             children = getNumbers(source.slice(i + 1), count - 1, isPermutation);
//         }
//         for (let child of children) {
//             result.push([...current, ...child]);
//         }
//     }
//     if (count == 25) {
//         result.forEach(shi => {
//             shi = shi.join()
//             console.log(shi)
//             fs.appendFileSync("./results.txt", shi);
//         })
//         return
//     } else {
//         return result;
//     }
// }
// // let arr = [1, 2, 3];
// // const result = getNumbers(arr, 2, false);
// // console.log(result);
// // //[ [ 1, 2 ], [ 1, 3 ], [ 2, 3 ] ]
// // const result2 = getNumbers(arr, 2);
// // console.log(result2);
// //[ [ 1, 2 ], [ 1, 3 ], [ 2, 1 ], [ 2, 3 ], [ 3, 1 ], [ 3, 2 ] ]
// // 带声调字符。
// const PHONETIC_SYMBOL = {
//     "ā": "a",
//     "á": "a",
//     "ǎ": "a",
//     "à": "a",
//     "ē": "e",
//     "é": "e",
//     "ě": "e",
//     "è": "e",
//     "ō": "o",
//     "ó": "o",
//     "ǒ": "o",
//     "ò": "o",
//     "ī": "i",
//     "í": "i",
//     "ǐ": "i",
//     "ì": "i",
//     "ū": "u",
//     "ú": "u",
//     "ǔ": "u",
//     "ù": "u",
//     "ü": "v",
//     "ǘ": "v",
//     "ǚ": "v",
//     "ǜ": "v",
//     "ń": "n",
//     "ň": "n",
//     "": "m",
// };
// const d = require("./dict-zi");
// let py = []
// for (let k in d) {
//     let p = d[k]
//     p.split(',').forEach(t => {
//         for (let tt in t) {
//             if (PHONETIC_SYMBOL[t[tt]]) {
//                 t = t.replace(t[tt], PHONETIC_SYMBOL[t[tt]])
//             }
//         }
//         py.push(t)
//     })
// }
// py = [...new Set(py)]
// py.sort()
// console.log(JSON.stringify(py))
// console.log(py.length)
// // getNumbers(py, 25);
// // console.log(result)
// function rp(arr, count) {
//     var result = [];
//     var cal = function(r, a, c) {
//         if (c == 0) {
//             result.push(r);
//             return;
//         }
//         for (var i = 0; i < a.length; i++) {
//             cal(r.concat(a[i]), a.slice(0, i + 1).concat(a.slice(i + 1)), c - 1);
//         }
//     };
//     cal([], arr, count);
//     return result;
// }

// function run() {
//     var r = rp([0, 1, 2], 5);
//     console.debug(r);
//     console.debug(r.length);
// }
// // run()
// /**
//  * 十进制和其他进制的相互转换
//  */
// class MyNumberConvertion {
//     constructor(chars) {
//         this.chars = chars;
//         this.RADIX = chars.length;
//         this.map = new Map();
//         for (let i = 0; i < this.RADIX; i++) {
//             let c = chars[i];
//             this.map.set(c, i);
//         }
//     }
//     /**
//      * 将十进制数字转换成指定进制
//      * @param {Number, String} num 
//      */
//     transfer(num) {
//         let a = new Number(num); //把字符串变成数字
//         let arr = [];
//         const RADIX = this.RADIX;
//         console.log(`num: ${num}`)
//         console.log(`a: ${a}`)
//         console.log(`RADIX: ${RADIX}`)
//         while (a > 0) {
//             let tmp = a % RADIX;
//             console.log(`tmp: ${tmp}`)
//             let c = this.chars[tmp];
//             arr.unshift(c);
//             console.log(`======`)
//             console.log(`a: ${a}`)
//             console.log(`RADIX: ${RADIX}`)
//             a = Math.trunc(a / RADIX) 
//             console.log(`newA: ${a}`)
//         }
//         while (arr.length < 25) {
//             arr.unshift(',a');
//         }
//         return arr.join('');
//     }
//     /**
//      * 将字符串还原成指定进制
//      * @param {String} str 
//      */
//     revert(str) {
//         str = str + '';
//         str = str.trim();
//         str = str.split(',').filter(s => s).map(p => `,${p}`)
//         let num = 0;
//         let numarr = []
//         let len = str.length;
//         let RADIX = this.RADIX;
//         for (let i = 0; i < len; i++) {
//             let s = str[i];
//             let a = this.map.get(str[i]);
//             num += a * Math.pow(RADIX, len - i - 1);
//             numarr.push()
//         }
//         return num;
//     }
// }
// console.log('64进制');
// // //初始化的字符串，字符串长度就是进制，从左到右，0对应数值0，最后一个字符~对应数值63
// let chars64 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-~';
// py = py.map(p => `,${p}`)
// chars64 = py
// // //初始化转换器
// const convertion64 = new MyNumberConvertion(chars64);
// // let str64 = '1';
// // let num64 = convertion64.transfer(str64); //将数字转换成64进制
// // let source64 = convertion64.revert(num64); //将64进制字符还原成原始数据
// // console.log(`原始数据：${str64}`);
// // console.log(`转换后：${num64}`)
// // console.log(`还原后：${source64}`);
// const shi = ['bai', 'ri', 'yi', 'shan', 'jin', 'huang', 'he', 'ru', 'hai', 'liu', 'yu', 'qiong', 'qian', 'li', 'mu', 'geng', 'shang', 'yi', 'ceng', 'lou'].map(s => `,${s}`)
// // const shi = ['bai', 'ri', 'yi', 'shan', 'jin', 'huang', 'he'].map(s => `,${s}`)
// let sourceshi = convertion64.revert(shi); //将64进制字符还原成原始数据
// console.log(`登鹳雀楼-编号：${sourceshi}`);
// // sourceshi = new Number(sourceshi).toLocaleString()
// console.log(`登鹳雀楼-编号：${sourceshi}`);
// let sourceshistr = convertion64.transfer(sourceshi); //将数字转换成64进制
// console.log(`登鹳雀楼-编号反查：${sourceshistr}`);

// const nj = require('numjs');
// const math = require('mathjs')

// const num = '352543112285244470000000000000000000012340000000451'
// // const num = '3'
// // const nnum = nj.subtract(num,1)
// const nnnum =math.subtract(math.bignumber(num),1)

// console.log(nnnum.toString())
const BigNumber = require('bignumber.js');

let a = BigNumber('100000000000000000000000000000000000000000000');
a = a.div(2) // 除以
a = a.modulo(3) // 取余
a = a.minus(0.1)// 减去
a = a.multipliedBy(3)// 乘法
a = a.plus(3)// 加法
console.log(a.toFixed())
