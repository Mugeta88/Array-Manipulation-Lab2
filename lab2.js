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






//Task 3: Render the List in the Browser:
let array = [];
let itemInput = document.getElementById("itemInput");
let addItemButton = document.getElementById("addArrayButton");
let removeItemButton = document.getElementById("removeArrayButton");
let cartList = document.getElementById("array");
 

addItemButton.addEventListener("click", function () {
  let item = itemInput.value;
 
  if (item === "") {
    alert("Please enter an item.");
    return;
  }
 
  array.push(item); // Add item to cart array
  renderCart();
  itemInput.value = ""; // Clear the input field
});
 

removeItemButton.addEventListener("click", function () {
  array.pop(); // Remove last item from cart array
  renderCart();
});
 

function renderCart() {
  cartList.innerHTML = ""; // Clear existing list
  for (let i = 0; i < array.length; i++) {
    let listItem = document.createElement("li");
    listItem.innerText = array[i];
    cartList.appendChild(listItem);
  }
}



cartList.addEventListener("click", (event) => {
    if (event.target.tagName === "LI") {
        cartList.removeChild(event.target);
    }
});
