// Task 1: Array Manipulation Basics:
let shoppingList = ["apple", "grape", "orange", "banana"];

// function addItem (item) {
//     let newShop = shoppingList.push(item);
//     return newShop;
// }
// addItem("milk");
// console.log(shoppingList);


// function removeLastItem () {
//     shoppingList.pop()
// }
// removeLastItem();
// console.log(shoppingList);


// function displayList() {
//     console.log(shoppingList)
// }
// displayList();




// Task 2: Filter and Search an Array:
// function addItem (item) {
//     let findItem = shoppingList.includes(item);
//     if (findItem) {
//         console.log("Item already in array!")
//     } else {
//         let newShop = shoppingList.push(item);
//         return newShop; 
//     }
// }
// addItem("bread")
// console.log(shoppingList)



function filterItems(term) {
    return shoppingList.filter(function search (item) {
        return item.includes(term);
    })
}
console.log(filterItems("ap"));
