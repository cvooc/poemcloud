use poemcloud_core::{revert, transfer};
use std::time::Instant;

fn main() {
    // Test revert: 离骚 -> number
    let poem = "离骚";
    println!("=== 测试: {} ===", poem);

    let start = Instant::now();
    let num = revert(poem);
    let revert_time = start.elapsed();
    println!("revert({}) = {}", poem, num);
    println!("耗时: {:?}", revert_time);

    // Test transfer: number -> poem
    println!("\n=== 测试: number -> poem ===");
    let start = Instant::now();
    let result = transfer(&num);
    let transfer_time = start.elapsed();
    println!("transfer({}) = {}", num, result);
    println!("耗时: {:?}", transfer_time);

    // Test with a longer poem (离骚 is actually very long, this is just a fragment)
    println!("\n=== 性能测试: 1000次 revert ===");
    let poem_long = "离骚";
    let start = Instant::now();
    for _ in 0..1000 {
        let _ = revert(poem_long);
    }
    let total_time = start.elapsed();
    println!("1000次 revert 总耗时: {:?}", total_time);
    println!("平均每次: {:?}", total_time / 1000);
}
