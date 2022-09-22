const d = require("./data/cut-word.json");
const dByZn = {}
let py = []
for (let k in d) {
    let p = d[k]
    p.forEach(t => {
        dByZn[t.word] = t
        py.push(t.pinyinLetter)
    })
}
py = [...new Set(py)].sort()
// 手动加入常用标点符号
py.push('，', '。', '；')
dByZn['，'] = { "word": '，', "pinyin": '，', "pinyinLetter": '，' }
dByZn['。'] = { "word": '。', "pinyin": '。', "pinyinLetter": '。' }
dByZn['；'] = { "word": '；', "pinyin": '；', "pinyinLetter": '；' }
charspy = py.map(p => `,${p}`)
const poemConvertion = require('./entity/poemConvertion');
// 初始化转换器
const convertionPy = new poemConvertion(charspy);
const shi = ['bai', 'ri', 'yi', 'shan', 'jin', '，', 'huang', 'he', 'ru', 'hai', 'liu', '，', 'yu', 'qiong', 'qian', 'li', 'mu', '，', 'geng', 'shang', 'yi', 'ceng', 'lou', '。'].map(s => `,${s}`)
let sourceshi = convertionPy.revert(shi);
console.log(`登鹳雀楼-编号：${sourceshi}`);
console.log(`登鹳雀楼-编号：${sourceshi}`);
let sourceshistr = convertionPy.transfer(sourceshi);
console.log(`登鹳雀楼-编号反查：${sourceshistr}`);
// for (var i = 0; i < 100; i++) {
//     let sourceshistr = convertionPy.transfer(i);
//     console.log(`诗云-第${i}号诗：${sourceshistr.slice(1)}`);
// }
const qinYuanChunXue = "北国风光，千里冰封，万里雪飘。望长城内外，惟余莽莽；大河上下，顿失滔滔。山舞银蛇，原驰蜡象，欲与天公试比高。须晴日，看红装素裹，分外妖娆。江山如此多娇，引无数英雄竞折腰。惜秦皇汉武，略输文采；唐宗宋祖，稍逊风骚。一代天骄，成吉思汗，只识弯弓射大雕。俱往矣，数风流人物，还看今朝。"
const qycx = [...qinYuanChunXue].map(s => dByZn[s].pinyinLetter).map(s => `,${s}`).join('')
let sourceshiqycx = convertionPy.revert(qycx);
console.log(`沁园春雪-编号：${sourceshiqycx}`);
let sourceshiqycxstr = convertionPy.transfer(sourceshiqycx);
console.log(`沁园春雪-编号反查：${sourceshiqycxstr}`);
sourceshiqycxstr = convertionPy.transfer(0);
console.log(`沁园春雪-编号反查：${sourceshiqycxstr}`);