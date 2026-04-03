use poemcloud_core::{get_pinyin_map, get_sorted_pinyins, poem_database::POEM_DATABASE};

fn main() {
    let pinyin_map = get_pinyin_map();
    let sorted = get_sorted_pinyins();
    
    println!("POEM_DATABASE entries: {}", POEM_DATABASE.len());
    println!("Sorted pinyins count: {}", sorted.len());
    
    // Find li and sao
    let li_idx = sorted.iter().position(|p| *p == "li");
    let sao_idx = sorted.iter().position(|p| *p == "sao");
    println!("li at index: {:?}", li_idx);
    println!("sao at index: {:?}", sao_idx);
    
    // Build char map manually for debug
    use std::collections::HashMap;
    let mut char_map = HashMap::new();
    for (pinyin_idx, pinyin) in sorted.iter().enumerate() {
        if let Some(words) = pinyin_map.get(pinyin) {
            for (char_idx, w) in words.iter().enumerate() {
                char_map.insert(w.word.to_string(), (pinyin.to_string(), char_idx));
            }
        }
    }
    println!("离 maps to: {:?}", char_map.get("离"));
    println!("骚 maps to: {:?}", char_map.get("骚"));
    
    // Calculate expected pynum
    if let (Some(li), Some(sao)) = (li_idx, sao_idx) {
        let radix = sorted.len();
        let pynum = li * radix + sao;
        println!("Expected pynum = {} * {} + {} = {}", li, radix, sao, pynum);
    }
}
