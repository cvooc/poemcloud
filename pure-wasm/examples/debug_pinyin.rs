use poemcloud_core::{revert, transfer};

fn main() {
    // Test basic
    let result = revert("离骚");
    println!("revert(离骚) = {}", result);
    
    // Test with known result
    let result2 = transfer("79595-567");
    println!("transfer(79595-567) = {}", result2);
}
