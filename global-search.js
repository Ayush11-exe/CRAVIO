const foodItems = [

    // PIZZA PALACE
    { name: "Margherita Pizza", category: "Pizza", restaurant: "Pizza Palace", image: "margherita.png", page: "pizza-palace.html" },
    { name: "Farmhouse Pizza", category: "Pizza", restaurant: "Pizza Palace", image: "farmhouse.png", page: "pizza-palace.html" },
    { name: "Cheese Burst Pizza", category: "Pizza", restaurant: "Pizza Palace", image: "cheese-burst.png", page: "pizza-palace.html" },
    { name: "Paneer Tikka Pizza", category: "Pizza", restaurant: "Pizza Palace", image: "paneer-tikka.png", page: "pizza-palace.html" },
    { name: "BBQ Chicken Pizza", category: "Pizza", restaurant: "Pizza Palace", image: "bbq-chicken.png", page: "pizza-palace.html" },
    { name: "Pepperoni Pizza", category: "Pizza", restaurant: "Pizza Palace", image: "pepperoni.png", page: "pizza-palace.html" },

    // BURGER HUB
    { name: "Classic Veg Burger", category: "Burgers", restaurant: "Burger Hub", image: "classic-veg-burger.png", page: "burger-hub.html" },
    { name: "Cheese Burger", category: "Burgers", restaurant: "Burger Hub", image: "cheese-burger.png", page: "burger-hub.html" },
    { name: "Crispy Chicken Burger", category: "Burgers", restaurant: "Burger Hub", image: "crispy-chicken-burger.png", page: "burger-hub.html" },
    { name: "Double Patty Burger", category: "Burgers", restaurant: "Burger Hub", image: "double-patty-burger.png", page: "burger-hub.html" },
    { name: "Veg Burger Combo", category: "Burgers", restaurant: "Burger Hub", image: "veg-burger-combo.png", page: "burger-hub.html" },
    { name: "Cheese Burger Combo", category: "Burgers", restaurant: "Burger Hub", image: "cheese-burger-combo.png", page: "burger-hub.html" },
    { name: "Chicken Burger Combo", category: "Burgers", restaurant: "Burger Hub", image: "chicken-burger-combo.png", page: "burger-hub.html" },

    // SPICE ROUTE
    { name: "Chicken Biryani", category: "Indian", restaurant: "Spice Route", image: "chicken-biryani.png", page: "spice-route.html" },
    { name: "Veg Biryani", category: "Indian", restaurant: "Spice Route", image: "veg-biryani.png", page: "spice-route.html" },
    { name: "Paneer Butter Masala", category: "Indian", restaurant: "Spice Route", image: "paneer-butter-masala.png", page: "spice-route.html" },
    { name: "Dal Makhani", category: "Indian", restaurant: "Spice Route", image: "dal-makhani.png", page: "spice-route.html" },
    { name: "Butter Naan", category: "Indian", restaurant: "Spice Route", image: "butter-naan.png", page: "spice-route.html" },
    { name: "Indian Thali", category: "Indian", restaurant: "Spice Route", image: "indian-thali.png", page: "spice-route.html" },

    // DRAGON BOWL
    { name: "Hakka Noodles", category: "Chinese", restaurant: "Dragon Bowl", image: "hakka-noodles.png", page: "dragon-bowl.html" },
    { name: "Fried Rice", category: "Chinese", restaurant: "Dragon Bowl", image: "fried-rice.png", page: "dragon-bowl.html" },
    { name: "Veg Manchurian", category: "Chinese", restaurant: "Dragon Bowl", image: "veg-manchurian.png", page: "dragon-bowl.html" },
    { name: "Spring Rolls", category: "Chinese", restaurant: "Dragon Bowl", image: "spring-rolls.png", page: "dragon-bowl.html" },
    { name: "Veg Momos", category: "Chinese", restaurant: "Dragon Bowl", image: "veg-momos.png", page: "dragon-bowl.html" },

    // SWEET TREATS
    { name: "Chocolate Lava Cake", category: "Desserts", restaurant: "Sweet Treats", image: "lava-cake.png", page: "sweet-treats.html" },
    { name: "Brownie", category: "Desserts", restaurant: "Sweet Treats", image: "brownie.png", page: "sweet-treats.html" },
    { name: "Cheesecake", category: "Desserts", restaurant: "Sweet Treats", image: "cheesecake.png", page: "sweet-treats.html" },
    { name: "Waffle", category: "Desserts", restaurant: "Sweet Treats", image: "waffle.png", page: "sweet-treats.html" },
    { name: "Red Velvet Cake", category: "Desserts", restaurant: "Sweet Treats", image: "red-velvet.png", page: "sweet-treats.html" },
    { name: "Tiramisu", category: "Desserts", restaurant: "Sweet Treats", image: "tiramisu.png", page: "sweet-treats.html" },

    // HEALTHY FOOD
    { name: "Veggie Salad", category: "Healthy Food", restaurant: "Healthy Food", image: "veggie-salad.png", page: "healthy-food.html" },
    { name: "Paneer Bowl", category: "Healthy Food", restaurant: "Healthy Food", image: "paneer-bowl.png", page: "healthy-food.html" },
    { name: "Fruit Bowl", category: "Healthy Food", restaurant: "Healthy Food", image: "fruit-bowl.png", page: "healthy-food.html" },
    { name: "Healthy Sandwich", category: "Healthy Food", restaurant: "Healthy Food", image: "healthy-sandwich.png", page: "healthy-food.html" },
    { name: "Protein Rice Bowl", category: "Healthy Food", restaurant: "Healthy Food", image: "protein-rice-bowl.png", page: "healthy-food.html" },
    { name: "Smoothie Bowl", category: "Healthy Food", restaurant: "Healthy Food", image: "smoothie-bowl.png", page: "healthy-food.html" },

    // BEVERAGES
    { name: "Coca Cola", category: "Beverages", restaurant: "Beverages", image: "coca-cola.png", page: "beverages.html" },
    { name: "Sprite", category: "Beverages", restaurant: "Beverages", image: "sprite.png", page: "beverages.html" },
    { name: "Cold Coffee", category: "Beverages", restaurant: "Beverages", image: "cold-coffee.png", page: "beverages.html" },
    { name: "Hot Coffee", category: "Beverages", restaurant: "Beverages", image: "hot-coffee.png", page: "beverages.html" },
    { name: "Masala Tea", category: "Beverages", restaurant: "Beverages", image: "masala-tea.png", page: "beverages.html" },
    { name: "Green Tea", category: "Beverages", restaurant: "Beverages", image: "green-tea.png", page: "beverages.html" },
    { name: "Fruit Juice", category: "Beverages", restaurant: "Beverages", image: "fruit-juice.png", page: "beverages.html" },
    { name: "Lime Soda", category: "Beverages", restaurant: "Beverages", image: "lime-soda.png", page: "beverages.html" }
];

const searchInput = document.getElementById("restaurantSearch");
const resultsContainer = document.getElementById("globalSearchResults");
const restaurantContainer = document.querySelector(".restaurant-container");

searchInput.addEventListener("input", function () {

    const query = this.value.toLowerCase().trim();

    if (query === "") {
        resultsContainer.innerHTML = "";
        restaurantContainer.style.display = "";
        resultsContainer.style.display = "none";
        return;
    }

    const results = foodItems.filter(item =>
        `${item.name} ${item.category} ${item.restaurant}`
            .toLowerCase()
            .includes(query)
    );

    restaurantContainer.style.display = "none";
    resultsContainer.style.display = "grid";

    if (results.length === 0) {
        resultsContainer.innerHTML =
            `<p class="no-results">No matching food found. Try another search!</p>`;
        return;
    }

    resultsContainer.innerHTML = results.map(item => `
        <a href="${item.page}" class="search-result-card">
            <img src="images/${item.image}" alt="${item.name}">
            <div class="search-result-details">
                <h3>${item.name}</h3>
                <p>${item.restaurant}</p>
                <span>${item.category}</span>
            </div>
        </a>
    `).join("");

});
// COUPON CODE FUNCTIONALITY

function copyCoupon(code) {

    navigator.clipboard.writeText(code)
        .then(() => {
            alert("Coupon code " + code + " copied successfully! 🎉");
        })
        .catch(() => {
            alert("Please copy this coupon manually: " + code);
        });

}