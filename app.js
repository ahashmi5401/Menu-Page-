const productMenu = [
  {
    name: "Classic Pancakes",
    price: "PKR 850",
    img: "https://images.unsplash.com/photo-1587732391656-4f6a5e8f8b26?w=800&q=80",
    description: "Fluffy buttermilk pancakes with maple syrup.",
    category: "Breakfast",
  },
  {
    name: "Veggie Omelette",
    price: "PKR 750",
    img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&q=80",
    description: "Three-egg omelette with fresh veggies and cheese.",
    category: "Breakfast",
  },
  {
    name: "Avocado Toast",
    price: "PKR 900",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    description: "Crispy toast topped with avocado and seasonings.",
    category: "Breakfast",
  },
  {
    name: "Classic Cheeseburger",
    price: "PKR 1450",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80",
    description: "Juicy beef patty with cheddar and special sauce.",
    category: "Lunch",
  },
  {
    name: "Caesar Salad",
    price: "PKR 1100",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
    description: "Fresh romaine with parmesan and house dressing.",
    category: "Lunch",
  },
  {
    name: "Spaghetti Pomodoro",
    price: "PKR 1600",
    img: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800&q=80",
    description: "Italian spaghetti with tomato basil sauce.",
    category: "Dinner",
  },
  {
    name: "Grilled Salmon",
    price: "PKR 2200",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    description: "Fresh salmon grilled with herbs and lemon.",
    category: "Dinner",
  },
  {
    name: "Ribeye Steak",
    price: "PKR 3400",
    img: "https://images.unsplash.com/photo-1604908177522-0a3a3d00d9d1?w=800&q=80",
    description: "Premium ribeye grilled to perfection.",
    category: "Dinner",
  },
  {
    name: "Iced Latte",
    price: "PKR 450",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
    description: "Chilled espresso with milk and ice.",
    category: "Beverages",
  },
  {
    name: "Fresh Orange Juice",
    price: "PKR 380",
    img: "https://images.unsplash.com/photo-1542444459-db9d1e3b7f43?w=800&q=80",
    description: "Fresh squeezed orange juice.",
    category: "Beverages",
  },
  {
    name: "Chocolate Lava Cake",
    price: "PKR 650",
    img: "https://images.unsplash.com/photo-1559628233-4f0b7f6f0f8e?w=800&q=80",
    description: "Warm molten chocolate cake with vanilla ice cream.",
    category: "Dessert",
  },
];

let main = document.getElementById('main')
const beverages = document.getElementById("beverages");
const all = document.getElementById("all");
const lunch = document.getElementById("lunch");
const dinner = document.getElementById("dinner");
const searchBar = document.getElementById('searchBar')
const search =document.getElementById('search')

function cardHTML(item) {
  return ` <div class="food-card">
        <img src="${item.img}" alt="" />
        <div class="card-body">
          <span class="tag">${item.category}</span>
          <h3 class="card-title">${item.name}</h3>
          <p class="card-desc">${item.description}</p>

          <div class="price-row">
            <p class="price">${item.price}</p>
            <button class="add-btn">Add</button>
          </div>
        </div>
      </div>`;
}
const filterHandler = (category) => {
    let returnItems = productMenu.filter((item) =>  {
        if(category) {
           return item.category.toLowerCase() === category.toLowerCase();
        }else {
            return true
        }
    }).map((item) => cardHTML(item))
    // console.log(returnItems)

    
    main.innerHTML = returnItems.join("")

}
filterHandler();
const searchHandler = () => {
  let searchValue = searchBar.value.toLowerCase()
  let filterValue = productMenu.filter((item) => item.name.toLowerCase().includes(searchValue))
  console.log(filterValue)
  if (filterValue.length === 0){
    return main.innerHTML = `<h1> No Items Found </h1>`
  }
  main.innerHTML = filterValue.map((item)=> cardHTML(item)).join("");
}
beverages.addEventListener("click",()=> filterHandler('beverages'));
all.addEventListener("click", ()=>filterHandler());
lunch.addEventListener("click",()=> filterHandler("lunch"));
dinner.addEventListener("click",()=> filterHandler("dinner"));
breakfast.addEventListener('click',()=> filterHandler('breakfast'))
search.addEventListener('click',() => searchHandler())