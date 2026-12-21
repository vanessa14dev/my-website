

console.log("Hello, World!");



const searchBox = document.getElementById("searchinp");
const searchBtn = document.getElementById("searchBtn");
console.log("Search box element:", searchBox);
console.log("Search button element:", searchBtn);


const listproducts=[
    {name:"bag",price:1000,description:"A stylish bag for everyday use",image:"https://images.pexels.com/photos/29709958/pexels-photo-29709958.jpeg"},
    {name:"shoes",price:2000,description:"Comfortable shoes for all occasions",image:"https://images.pexels.com/photos/15878214/pexels-photo-15878214.jpeg"},
    {name:"watch",price:3000,description:"Elegant watch to complement any outfit",image:"https://images.pexels.com/photos/12862410/pexels-photo-12862410.jpeg"},
    {name:"belt",price:4000,description:"Quality belt to complete your look",image:"https://images.pexels.com/photos/1560288/pexels-photo-1560288.jpeg"},
    {name:"sunglasses",price:5000,description:"UV protection sunglasses for sunny days",image:"https://images.pexels.com/photos/29709958/pexels-photo-29709958.jpeg"}
]

searchBtn.addEventListener("click", () => {
  const query = searchBox.value;
  const filteredProducts = listproducts.filter(product => product.name.toLowerCase().includes(query.toLowerCase()));
  console.log("Filtered products:", filteredProducts);
  console.log("Submitted search:", query);
});
