var meals = [
  {
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    level: "Intermediate",
    category: "Asian",
    rating: "4.7",
    reviews: "(312 reviews)",
    prep: "15 min",
    cook: "25 min",
    servings: "4 people",
    image: "../images/thai-green-curry.jpg",
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves",
      "1 tablespoon vegetable oil",
    ],
  },
  {
    name: "Creamy Tuscan Pasta",
    description:
      "Rich and creamy pasta with spinach, garlic and sun-dried tomatoes",
    level: "Easy",
    category: "Italian",
    rating: "4.9",
    reviews: "(428 reviews)",
    prep: "10 min",
    cook: "20 min",
    servings: "3 people",
    image: "../images/cream-tuscan-pasta.jpg",
    ingredients: [
      "250g fettuccine pasta",
      "2 tablespoons olive oil",
      "3 cloves garlic, minced",
      "1/2 cup sun-dried tomatoes",
      "1 cup fresh spinach",
      "200ml cooking cream",
      "1/2 cup grated Parmesan",
      "Salt and black pepper",
      "1 teaspoon Italian seasoning",
    ],
  },
  {
    name: "Classic Beef Burger",
    description:
      "Juicy homemade beef burger with fresh lettuce and a toasted bun",
    level: "Easy",
    category: "American",
    rating: "4.8",
    reviews: "(256 reviews)",
    prep: "15 min",
    cook: "15 min",
    servings: "4 people",
    image: "../images/classic-beef-burger.jpg",
    ingredients: [
      "500g ground beef",
      "4 burger buns",
      "4 slices cheddar cheese",
      "1 tomato, sliced",
      "4 lettuce leaves",
      "1 small red onion, sliced",
      "2 tablespoons mayonnaise",
      "1 tablespoon mustard",
      "Salt and black pepper",
    ],
  },
  {
    name: "Fresh Mediterranean Salad",
    description: "A refreshing mix of crisp vegetables, olives and feta cheese",
    level: "Easy",
    category: "Mediterranean",
    rating: "4.6",
    reviews: "(189 reviews)",
    prep: "15 min",
    cook: "0 min",
    servings: "2 people",
    image: "../images/fresh-mediterranean-salad.jpg",
    ingredients: [
      "2 cups chopped cucumber",
      "2 ripe tomatoes",
      "1/2 red onion, thinly sliced",
      "1/2 cup Kalamata olives",
      "100g feta cheese",
      "2 tablespoons olive oil",
      "1 tablespoon lemon juice",
      "1 teaspoon dried oregano",
      "Salt and black pepper",
    ],
  },
  {
    name: "Chicken Teriyaki Bowl",
    description:
      "Tender glazed chicken served with rice and colorful vegetables",
    level: "Intermediate",
    category: "Japanese",
    rating: "4.8",
    reviews: "(341 reviews)",
    prep: "15 min",
    cook: "20 min",
    servings: "2 people",
    image: "../images/xavier-chng-hEeA50ZHo4o-unsplash.jpg",
    ingredients: [
      "300g boneless chicken thighs",
      "2 cups cooked rice",
      "3 tablespoons soy sauce",
      "2 tablespoons honey",
      "1 tablespoon rice vinegar",
      "1 teaspoon grated ginger",
      "1 clove garlic, minced",
      "1 cup broccoli florets",
      "1 tablespoon sesame seeds",
      "2 spring onions",
    ],
  },
];

let currentIndex = 0;

function displayMeals() {
  var meal = meals[currentIndex];

  var cartona = `
    <div class="col-lg-5 photo-panel">
      <img id="meal-image" class="meal-image" src="${meal.image}" alt="Selected meal">
      <div class="rating-pill">
        <i class="bi bi-star-fill"></i>
        <strong id="meal-rating">${meal.rating}</strong>
        <span id="meal-reviews">${meal.reviews}</span>
      </div>
      <div class="meal-stats">
        <div><i class="bi bi-clock-fill"></i><small>Prep Time</small><strong id="prep-time">${meal.prep}</strong></div>
        <div><i class="bi bi-fire"></i><small>Cook Time</small><strong id="cook-time">${meal.cook}</strong></div>
        <div><i class="bi bi-people-fill"></i><small>Servings</small><strong id="servings">${meal.servings}</strong></div>
      </div>
    </div>
  `;

  document.getElementById("recipe-card").innerHTML = cartona;
}

function nextMeal() {
  currentIndex = (currentIndex + 1) % meals.length;
  displayMeals();
}

displayMeals();

document.getElementById("next-meal-btn").addEventListener("click", nextMeal);

