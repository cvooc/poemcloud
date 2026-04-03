mod poem_database;

use num_bigint::BigUint;
use num_integer::Integer;
use num_traits::{One, Zero};
use poem_database::{POEM_DATABASE, PoemWord};
use std::collections::HashMap;
use std::sync::OnceLock;

static PINYIN_MAP: OnceLock<HashMap<String, Vec<PoemWord>>> = OnceLock::new();
static SORTED_PINYINS: OnceLock<Vec<String>> = OnceLock::new();
static CHAR_TO_PINYIN: OnceLock<HashMap<String, (String, usize)>> = OnceLock::new();

fn build_pinyin_map() -> HashMap<String, Vec<PoemWord>> {
    let mut m = HashMap::new();
    for (pinyin, words) in POEM_DATABASE.entries() {
        m.insert(pinyin.to_string(), words.to_vec());
    }
    // Add punctuation chars - they map to themselves
    for punct in ["，", "。", "；", "！", "？", "《", "》", "：", "、", "\"", "\""] {
        m.insert(punct.to_string(), vec![PoemWord {
            pinyin_letter: punct,
            pinyin: punct,
            word: punct,
        }]);
    }
    m
}

fn build_sorted_pinyins() -> Vec<String> {
    let mut pinyins: Vec<String> = POEM_DATABASE.keys().map(|k| k.to_string()).collect();
    pinyins.sort();
    pinyins.extend_from_slice(&[
        "，".to_string(), "。".to_string(), "；".to_string(), "！".to_string(),
        "？".to_string(), "《".to_string(), "》".to_string(), "：".to_string(),
        "、".to_string(), "\"".to_string(), "\"".to_string(),
    ]);
    pinyins
}

fn build_char_to_pinyin() -> HashMap<String, (String, usize)> {
    let sorted = get_sorted_pinyins();
    let mut m = HashMap::new();
    for (_pinyin_idx, pinyin) in sorted.iter().enumerate() {
        if let Some(words) = POEM_DATABASE.get(pinyin) {
            for (char_idx, w) in words.iter().enumerate() {
                m.insert(w.word.to_string(), (pinyin.to_string(), char_idx));
            }
        }
    }
    for punct in ["，", "。", "；", "！", "？", "《", "》", "：", "、", "\"", "\""] {
        m.insert(punct.to_string(), (punct.to_string(), 0));
    }
    m
}

fn get_pinyin_map() -> &'static HashMap<String, Vec<PoemWord>> {
    PINYIN_MAP.get_or_init(build_pinyin_map)
}

fn get_sorted_pinyins() -> &'static Vec<String> {
    SORTED_PINYINS.get_or_init(build_sorted_pinyins)
}

fn get_char_to_pinyin() -> &'static HashMap<String, (String, usize)> {
    CHAR_TO_PINYIN.get_or_init(build_char_to_pinyin)
}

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

/// Revert poem string to "pynum-cnnum" format
pub fn revert(poem: &str) -> String {
    let chars: Vec<char> = poem.chars().collect();
    let sorted = get_sorted_pinyins();
    let char_map = get_char_to_pinyin();
    let pinyin_map = get_pinyin_map();
    let radix = BigUint::from(sorted.len());

    // Part 1: pynum - use BigUint
    let mut pynum = BigUint::zero();
    let mut all_cn_char = Vec::new();
    let mut index_arr = Vec::new();

    for ch in chars.iter() {
        let ch_str = ch.to_string();
        if let Some((pinyin, char_idx)) = char_map.get(&ch_str) {
            if let Some(pinyin_idx) = sorted.iter().position(|p| p == pinyin) {
                pynum = pynum * &radix + pinyin_idx;
            }
            if let Some(words) = pinyin_map.get(pinyin) {
                all_cn_char.push(words.len() as u32);
                index_arr.push(*char_idx as u32);
            } else {
                all_cn_char.push(1);
                index_arr.push(0);
            }
        } else {
            pynum = pynum * &radix;
            all_cn_char.push(1);
            index_arr.push(0);
        }
    }

    // Part 2: cnnum
    let cnnum = index_arr_to_big_number(&index_arr, &all_cn_char);

    format!("{}-{}", pynum, cnnum)
}

/// Transfer "pynum-cnnum" to poem string
pub fn transfer(num: &str) -> String {
    let parts: Vec<&str> = num.split('-').collect();
    let pynum_str = parts.first().unwrap_or(&"0");
    let cnnum_str = parts.get(1).unwrap_or(&"0");

    let pynum = BigUint::parse_bytes(pynum_str.as_bytes(), 10).unwrap_or_default();
    let cnnum = BigUint::parse_bytes(cnnum_str.as_bytes(), 10).unwrap_or_default();

    let sorted = get_sorted_pinyins();
    let pinyin_map = get_pinyin_map();
    let radix = BigUint::from(sorted.len());

    // Convert pynum to pinyin array
    let mut py_arr = Vec::new();
    let mut tmp_pynum = pynum;
    while tmp_pynum > BigUint::zero() {
        let (div, rem) = tmp_pynum.div_rem(&radix);
        let idx = usize::try_from(rem).unwrap_or(0);
        if idx < sorted.len() {
            py_arr.push(sorted[idx].clone());
        }
        tmp_pynum = div;
    }
    py_arr.reverse();

    // Handle empty py_arr (when pynum is 0)
    if py_arr.is_empty() {
        py_arr.push(sorted[0].clone());
    }

    // Get all possible chars for each pinyin
    let all_cn_char: Vec<u32> = py_arr
        .iter()
        .map(|p| {
            pinyin_map
                .get(p)
                .map(|w| w.len() as u32)
                .unwrap_or(1)
        })
        .collect();

    // Convert cnnum to index array
    let index_arr = big_number_to_index_arr(&cnnum, &all_cn_char);

    // Build poem - use py_arr.len() as the length
    let poem_len = py_arr.len();
    
    let poem: String = py_arr
        .iter()
        .enumerate()
        .take(poem_len)
        .map(|(k, pinyin)| {
            let idx = index_arr.get(k).copied().unwrap_or(0) as usize;
            if let Some(words) = pinyin_map.get(pinyin) {
                words.get(idx).map(|w| w.word).unwrap_or("?")
            } else {
                "?"
            }
        })
        .collect();

    poem
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_revert_lisao() {
        let result = revert("离骚");
        assert_eq!(result, "79595-567");
    }

    #[test]
    fn test_transfer_lisao() {
        let result = transfer("79595-567");
        assert_eq!(result, "离骚");
    }
}
