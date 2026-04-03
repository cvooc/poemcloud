mod poem_database;

use num_bigint::BigUint;
use num_traits::{One, Zero};
use poem_database::{POEM_DATABASE, PoemWord};
use std::collections::HashMap;
use std::sync::OnceLock;

fn product(arr: &[u32]) -> BigUint {
    arr.iter().fold(BigUint::one(), |result, &v| result * v)
}

fn index_arr_to_big_number(arr: &[u32], max_arr: &[u32]) -> BigUint {
    let mut sort = BigUint::zero();
    for (k, &v) in arr.iter().enumerate() {
        let big_v = BigUint::from(v);
        let radix = product(&max_arr[k + 1..]);
        sort = sort + big_v * radix;
    }
    sort
}

fn big_number_to_index_arr(num: &BigUint, max_arr: &[u32]) -> Vec<u32> {
    let mut result = Vec::new();
    let mut t = num.clone();

    for k in 0..max_arr.len() {
        let radix = if k + 1 < max_arr.len() {
            product(&max_arr[k + 1..])
        } else {
            BigUint::one()
        };

        if radix.is_zero() {
            result.push(0);
            continue;
        }

        let v = &t / &radix;
        let v_u32: u32 = u32::try_from(v.clone()).unwrap_or(0);
        result.push(v_u32);
        t = t - v * radix;
    }
    result
}

// Build a map: pinyin -> Vec<PoemWord>
fn build_pinyin_map() -> HashMap<String, Vec<PoemWord>> {
    let mut m = HashMap::new();
    for (pinyin, words) in POEM_DATABASE.entries() {
        let words_vec: Vec<PoemWord> = words.to_vec();
        m.insert(pinyin.to_string(), words_vec);
    }
    m
}

// Build sorted pinyin list (like JS charspy array)
fn build_sorted_pinyins() -> Vec<String> {
    let mut pinyins: Vec<String> = POEM_DATABASE.keys().map(|k| k.to_string()).collect();
    pinyins.sort();
    pinyins
}

// Global pinyin map using OnceLock
static PINYIN_MAP: OnceLock<HashMap<String, Vec<PoemWord>>> = OnceLock::new();
static SORTED_PINYINS: OnceLock<Vec<String>> = OnceLock::new();

pub fn get_pinyin_map() -> &'static HashMap<String, Vec<PoemWord>> {
    PINYIN_MAP.get_or_init(build_pinyin_map)
}

pub fn get_sorted_pinyins() -> &'static Vec<String> {
    SORTED_PINYINS.get_or_init(build_sorted_pinyins)
}

/// Transfer number array + max_arr to poem string
/// This replicates the WASM calc() function's reverse operation
pub fn transfer_with_arrays(arr: &[u32], max_arr: &[u32]) -> String {
    let big_num = index_arr_to_big_number(arr, max_arr);
    let index_arr = big_number_to_index_arr(&big_num, max_arr);
    
    let pinyin_map = get_pinyin_map();
    let sorted_pinyins = get_sorted_pinyins();
    
    let mut poem = String::new();
    for (k, &idx) in index_arr.iter().enumerate() {
        if let Some(pinyin) = sorted_pinyins.get(k) {
            if let Some(words) = pinyin_map.get(pinyin) {
                let idx_usize = idx as usize;
                if idx_usize < words.len() {
                    poem.push_str(words[idx_usize].word);
                } else {
                    poem.push('?');
                }
            } else {
                poem.push('?');
            }
        } else {
            poem.push('?');
        }
    }
    
    poem
}

/// Revert poem string to (arr, max_arr) format
pub fn revert_to_arrays(poem: &str) -> (Vec<u32>, Vec<u32>) {
    let chars: Vec<char> = poem.chars().collect();
    let mut arr = Vec::new();
    let mut max_arr = Vec::new();

    let pinyin_map = get_pinyin_map();

    for ch in chars.iter() {
        let ch_str = ch.to_string();
        
        let mut found = false;
        for (_, words) in pinyin_map.iter() {
            for (idx, w) in words.iter().enumerate() {
                if w.word == ch_str {
                    arr.push(idx as u32);
                    max_arr.push(words.len() as u32);
                    found = true;
                    break;
                }
            }
            if found {
                break;
            }
        }
        
        if !found {
            arr.push(0);
            max_arr.push(1);
        }
    }

    (arr, max_arr)
}
