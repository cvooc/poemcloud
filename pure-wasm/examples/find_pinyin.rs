use poemcloud_core::get_sorted_pinyins;

fn main() {
    let sorted_pinyins = get_sorted_pinyins();
    
    println!("sorted_pinyins[286] = {}", sorted_pinyins[286]);
    println!("sorted_pinyins[99] = {}", sorted_pinyins[99]);
    
    // Also check 0-10
    println!("\nFirst 10 pinyins:");
    for i in 0..10 {
        println!("  [{}] = {}", i, sorted_pinyins[i]);
    }
}
