use poemcloud_core::{revert_to_arrays, transfer_with_arrays, get_pinyin_map, get_sorted_pinyins};

fn main() {
    // First, let's debug what POEM_DATABASE looks like
    let pinyin_map = get_pinyin_map();
    let sorted_pinyins = get_sorted_pinyins();
    
    println!("Total pinyins: {}", pinyin_map.len());
    println!("Total sorted pinyins: {}", sorted_pinyins.len());
    
    // Find pinyin for "离" and "骚"
    let test_chars = ["离", "骚"];
    for ch in test_chars.iter() {
        println!("\n=== Looking for char: {} ===", ch);
        for (pinyin, words) in pinyin_map.iter() {
            for (idx, w) in words.iter().enumerate() {
                if w.word == *ch {
                    println!("Found! pinyin={}, index={}, total_chars={}", pinyin, idx, words.len());
                    // Also find this pinyin's index in sorted list
                    if let Some(sorted_idx) = sorted_pinyins.iter().position(|p| p == pinyin) {
                        println!("  Sorted pinyin index: {}", sorted_idx);
                    }
                    break;
                }
            }
        }
    }
    
    // Test revert
    let poem = "离骚";
    println!("\n=== Testing revert: {} ===", poem);
    let (arr, max_arr) = revert_to_arrays(poem);
    println!("arr: {:?}", arr);
    println!("max_arr: {:?}", max_arr);
    
    // Test transfer
    let result = transfer_with_arrays(&arr, &max_arr);
    println!("transfer result: {}", result);
    
    // Compare with expected from WASM calc()
    // WASM has arr = [286, 99, ...], max_arr = [287, 100, ...]
    println!("\n=== WASM expected: arr=[286, 99], max_arr=[287, 100] ===");
}
