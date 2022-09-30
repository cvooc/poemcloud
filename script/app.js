// 初始化转换器
const poemConvertion = require('./entity/poemConvertion')
const convertionPy = new poemConvertion()
// TEST1
const 登鹳雀楼 = '白日依山尽，黄河入海流。欲穷千里目，更上一层楼。'
let sourceshi = convertionPy.revert(登鹳雀楼)
console.log(`登鹳雀楼-编号：${sourceshi}`)
console.log(`==========================`)
let sourceshistr = convertionPy.transfer(sourceshi)
// console.log(`登鹳雀楼-编号反查：${sourceshistr.poem.map(o => o.word)}`)
console.log(JSON.stringify(sourceshistr))
// TEST2
// const 沁园春雪 =
//   '北国风光，千里冰封，万里雪飘。望长城内外，惟余莽莽；大河上下，顿失滔滔。山舞银蛇，原驰蜡象，欲与天公试比高。须晴日，看红装素裹，分外妖娆。江山如此多娇，引无数英雄竞折腰。惜秦皇汉武，略输文采；唐宗宋祖，稍逊风骚。一代天骄，成吉思汗，只识弯弓射大雕。俱往矣，数风流人物，还看今朝。'
// let sourceshiqycx = convertionPy.revert(沁园春雪)
// console.log(`沁园春雪-编号：${sourceshiqycx}`)
// let sourceshiqycxstr = convertionPy.transfer(sourceshiqycx)
// console.log(`沁园春雪-编号反查：${sourceshiqycxstr}`)
// for (var i = 10234; i < 10034254321; i++) {
//   let sourceshistr = convertionPy.transfer(i)
//   console.log(`诗云-第${i}号诗：${sourceshistr.poem.map(o => o.word)}`)
// }
