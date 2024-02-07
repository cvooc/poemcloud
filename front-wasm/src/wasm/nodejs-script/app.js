const fs = require('fs')
// 读取JSON文件
const jsonData = require('../assets/word-data.json') // 替换为实际的JSON文件路径
// 将JSON对象转换为Rust静态对象字符串
function convertToRust(poemDatabase) {
  let rustObject = `use phf::{ phf_map };
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
pub struct PoemWord {
    pinyin_letter: &'static str,
    pinyin: &'static str,
    word: &'static str,
}
pub static POEM_DATABASE: phf::Map<&'static str, &'static [PoemWord]> = phf_map! {\n`
  // 遍历每个键值对
  Object.entries(poemDatabase).forEach(([key, value]) => {
    rustObject += `  "${key}" => &[\n`
    // 遍历数组
    value.forEach(item => {
      rustObject += `    PoemWord{ pinyin_letter: "${item.pinyinLetter}", pinyin: "${item.pinyin}", word: "${item.word}" },\n`
    })
    rustObject += '  ],\n'
  })
  rustObject += '};\n'
  return rustObject
}

// 将Rust静态对象写入文件
fs.writeFileSync('poem_database.rs', convertToRust(jsonData), 'utf-8')

console.log('Conversion completed. Rust file generated: poem_database.rs')
