// 所有可能结果
// [0, 0, 0], [0, 0, 1], [0, 0, 2], [0, 0, 3]
// [0, 1, 0], [0, 1, 1], [0, 1, 2], [0, 1, 3]
// [0, 2, 0], [0, 2, 1], [0, 2, 2], [0, 2, 3]
// [0, 3, 0], [0, 3, 1], [0, 3, 2], [0, 3, 3]
// [0, 4, 0], [0, 4, 1], [0, 4, 2], [0, 4, 3]
// // ==
// [1, 0, 0], [1, 0, 1], [1, 0, 2], [1, 0, 3]
// [1, 1, 0], [1, 1, 1], [1, 1, 2], [1, 1, 3]
// [1, 2, 0], [1, 2, 1], [1, 2, 2], [1, 2, 3]
// [1, 3, 0], [1, 3, 1], [1, 3, 2], [1, 3, 3]
// [1, 4, 0], [1, 4, 1], [1, 4, 2], [1, 4, 3]
// // ==
// [2, 0, 0], [2, 0, 1], [2, 0, 2], [2, 0, 3]
// [2, 1, 0], [2, 1, 1], [2, 1, 2], [2, 1, 3]
// [2, 2, 0], [2, 2, 1], [2, 2, 2], [2, 2, 3]
// [2, 3, 0], [2, 3, 1], [2, 3, 2], [2, 3, 3]
// [2, 4, 0], [2, 4, 1], [2, 4, 2], [2, 4, 3]
// Array.prototype.product = function () {
//     return this.reduce((t, v) => t * v, 1)
// }
// Number.prototype.forEachNum = function (call) {
//     for (let i = 0; i < num; i++) {
//         call(i)
//     }
// }
// const answer = [1, 2, 3]
// const arr = [3, 5, 4, 6, 7, 57, 1] // 数组length
// const num = arr.product() // 最大组合数
// let sort = 0
// const result = []
// num.forEachNum(i => {
//     const r = []
//     let t = i
//     arr.forEach((_, k) => {
//         const radix = arr.filter((_, i) => i > k).product()
//         const v = Math.trunc(t / radix)
//         t -= v * radix
//         r.push(v)
//     })
//     console.log(i, r)
//     result.push(r.join())
// })
const indexArrToBignumber = (arr, maxArr) => {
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
const bignumberToIndexArr = (num, maxArr) => {
    const r = []
    // 根据序号生成数组
    let t = new BigNumber(`${num}`)
    maxArr.forEach((_, k) => {
        const radix = maxArr.filter((_, i) => i > k).product()
        let v = t.div(radix).integerValue(BigNumber.ROUND_DOWN)
        // console.log(`${t.toFixed()} - ${v.multipliedBy(radix).toFixed()}`)
        t = t.minus(v.multipliedBy(radix).toFixed())
        r.push(v.toFixed())
        // console.log()
    })
    return r
}
const BigNumber = require('bignumber.js')
Array.prototype.product = function() {
    const p = this.reduce((t, v) => {
        const bigT = new BigNumber(t)
        const bigV = new BigNumber(v)
        return bigT.multipliedBy(bigV).toFixed()
    }, 1)
    console.log(`${this} - ${p}`)
    return p
}
// const arr = [3, 5, 1, 6, 7] // 数组length
// const num = arr.product() // 最大组合数
// // 根据序号生成索引数组
// const result = []
// const resultsort = []
// for (let i = 0; i < num; i++) {
//     let r = bignumberToIndexArr(i, arr)
//     // const r = []
//     // // 根据序号生成数组
//     // let t = new BigNumber(`${i}`)
//     // arr.forEach((_, k) => {
//     //     const radix = arr.filter((_, i) => i > k).product()
//     //     const v = t.div(radix).integerValue(BigNumber.ROUND_DOWN)
//     //     t = t.minus(v.multipliedBy(radix))
//     //     r.push(v.toFixed())
//     // })
//     result.push(r.join())
//     const sort = indexArrToBignumber(r, arr)
//     // // 生成数组完成
//     // let sort = new BigNumber(0)
//     // // 根据数组反推序号
//     // r.forEach((_, k) => {
//     //     const v = new BigNumber(_)
//     //     const radix = arr.filter((_, i) => i > k).product()
//     //     sort = sort.plus(v.multipliedBy(radix))
//     // })
//     console.log(i, r, sort)
//     resultsort.push(r.join())
// }
// console.log(`结果共: ${result.length} 去重后为: ${[...new Set(result)].length}`)
// console.log(
//     `结果共: ${resultsort.length} 去重后为: ${[...new Set(resultsort)].length}`
// )
// // =================
// const rrrr = [18, 3, 296, 65, 67, 0, 59, 66, 41, 17, 54, 0, 236, 24, 103, 179, 40, 0, 25, 24, 296, 5, 24, 0]
// const rarr = [19, 4, 297, 66, 68, 1, 60, 67, 42, 18, 55, 1, 237, 25, 104, 180, 41, 1, 26, 25, 297, 6, 25, 1]
// let r = bignumberToIndexArr('2229834079831620198448511999999999', rarr)
// const sort = indexArrToBignumber(r, rarr)
// const sortReal = indexArrToBignumber([18, 3, 296, 65, 67, 0, 59, 66, 41, 17, 54, 0, 236, 24, 103, 179, 40, 0, 25, 24, 296, 5, 24, 0], rarr)
// 索引中不应该存在负数, WHY?
// const sortRealr = indexArrToBignumber([19, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0], rarr)
// console.log(`还原数组: ${r}`)
// console.log(`反转编号: ${sort}`)
// console.log(`应为编号: ${sortReal}`)
// console.log(`应为编号: ${sortRealr}`)
const arrrr = [3, 5, 1, 600, 600, 600, 7, 7, 7, 7]
const arrrrr = [2, 4, 0, 599, 599, 599, 599, 6, 6, 6, 6]
const bignnnnn = indexArrToBignumber(arrrrr, arrrr)
console.log(`应为编号: ${bignnnnn}`)
console.log(`应为编号: ${bignumberToIndexArr(bignnnnn,arrrr)}`)