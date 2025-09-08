
const menu = [
  {
    id: 1, name: "Margherita Pizza", price: 130, img: "../../images/pizza.webp", category: "Pizza",
    modifiers: [
      { id: "size", label: "Size", type: "single", options: [{ v: "Small" }, { v: "Medium" }, { v: "Large" }] },
      { id: "toppings", label: "Toppings", type: "multi", options: [{ v: "Extra Cheese" }, { v: "Olives" }, { v: "Jalapeño" }] }
    ]
  },
  {
    id: 2, name: "Veggie Burger", price:120, img: "../../../../images/burger.webp", category: "Burgers",
    modifiers: [
      { id: "doneness", label: "Doneness", type: "single", options: [{ v: "Well Done" }, { v: "Medium" }] },
      { id: "extras", label: "Extras", type: "multi", options: [{ v: "Cheese" }, { v: "Tomato" }, { v: "Lettuce" }] }
    ]
  },
  {
    id: 3, name: "Pasta Alfredo", price: 150, img: "../../images/pasta1.webp", category: "Pasta",
    modifiers: [
      { id: "protein", label: "Protein", type: "single", options: [{ v: "None" }, { v: "Chicken" }, { v: "Mushroom" }] }
    ]
  },
  {
    id: 4, name: "Caesar Salad", price: 150, img: "../../images/salad.webp", category: "Salads",
    modifiers: [
      { id: "dressing", label: "Dressing", type: "single", options: [{ v: "Light" }, { v: "Regular" }] },
      { id: "add", label: "Add-ons", type: "multi", options: [{ v: "Croutons" }, { v: "Parmesan" }] }
    ]
  },
  {
    id: 5, name: "Pepperoni Pizza", price: 250, img: "../../images/pizza2.webp", category: "Pizza",
    modifiers: [
      { id: "size", label: "Size", type: "single", options: [{ v: "Small" }, { v: "Medium" }, { v: "Large" }] },
      { id: "extras", label: "Extras", type: "multi", options: [{ v: "Extra Cheese" }, { v: "Bacon" }] }
    ]
  },
  {
  id: 6,
  name: "Paneer Burger",
  price: 250,
  img: "../../images/burger.webp",
  category: "Burgers",
  modifiers: [
    { id: "doneness", label: "Doneness", type: "single", options: [{ v: "Well Done" }, { v: "Medium" }] },
    { id: "extras", label: "Extras", type: "multi", options: [{ v: "Cheese" }, { v: "Lettuce" }, { v: "Tomato" }] }
  ]
},
  {
    id: 7, name: "Veggie Pizza", price: 350, img: "../../images/pizza3.webp", category: "Pizza",
    modifiers: [
      { id: "size", label: "Size", type: "single", options: [{ v: "Small" }, { v: "Medium" }, { v: "Large" }] },
      { id: "toppings", label: "Toppings", type: "multi", options: [{ v: "Bell Peppers" }, { v: "Olives" }, { v: "Mushrooms" }] }
    ]
  },
  {
    id: 8, name: "Chocolate Cake", price: 190, img: "../../images/cake1.webp", category: "Desserts",
    modifiers: [
      { id: "size", label: "Slice Size", type: "single", options: [{ v: "Small" }, { v: "Medium" }, { v: "Large" }] },
      { id: "extras", label: "Extras", type: "multi", options: [{ v: "Choco Chips" }, { v: "Whipped Cream" }] }
    ]
  },
  {
    id: 9, name: "Coca Cola", price: 150, img: "../../images/cola.webp", category: "Soft Drinks",
    modifiers: [
      { id: "size", label: "Size", type: "single", options: [{ v: "Small" }, { v: "Medium" }, { v: "Large" }] }
    ]
  },
  {
    id: 10, name: "Orange Juice", price: 260, img: "../../images/cola2.webp", category: "Soft Drinks",
    modifiers: [
      { id: "size", label: "Size", type: "single", options: [{ v: "Small" }, { v: "Medium" }, { v: "Large" }] },
      { id: "extras", label: "Extras", type: "multi", options: [{ v: "Ice" }, { v: "Sugar" }] }
    ]
  },
  {
    id: 11, name: "French Fries", price: 150, img: "../../images/fries.webp", category: "Sides",
    modifiers: [
      { id: "size", label: "Size", type: "single", options: [{ v: "Small" }, { v: "Medium" }, { v: "Large" }] },
      { id: "extras", label: "Extras", type: "multi", options: [{ v: "Ketchup" }, { v: "Cheese" }] }
    ]
  },
  {
    id: 12, name: "Cheesecake", price: 250, img: "../../images/cake2.webp", category: "Desserts",
    modifiers: [
      { id: "extras", label: "Extras", type: "multi", options: [{ v: "Strawberry" }, { v: "Chocolate Sauce" }] }
    ]
  }
];

export default menu;
