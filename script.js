const fruits = [
  { name: "Apple", color: "Red", calories: 52, pricePerKg: 3.5, origin: "USA" },
  {
    name: "Banana",
    color: "Yellow",
    calories: 89,
    pricePerKg: 1.2,
    origin: "Ecuador",
  },
  {
    name: "Orange",
    color: "Orange",
    calories: 47,
    pricePerKg: 2.8,
    origin: "Spain",
  },
  {
    name: "Strawberry",
    color: "Red",
    calories: 32,
    pricePerKg: 6.0,
    origin: "Mexico",
  },
  {
    name: "Mango",
    color: "Orange",
    calories: 60,
    pricePerKg: 4.0,
    origin: "India",
  },
  {
    name: "Grapes",
    color: "Green",
    calories: 69,
    pricePerKg: 2.5,
    origin: "Italy",
  },
  {
    name: "Pineapple",
    color: "Brown",
    calories: 50,
    pricePerKg: 3.0,
    origin: "Costa Rica",
  },
];

// Create a container to hold all the fruit cards.
const container = document.createElement("div");
container.classList.add("fruit-catalog");
document.body.append(container);

// Create a for of loop to loop over the fruits array and create one card per loop.
for (let fruit of fruits) {
  // Create the card
  const card = document.createElement("article");
  card.classList.add("fruit-card");
  // Create h2, img, 3x paragraph for info, calories, price
  // add textContent / attributes to our newly created elements

  // h2
  const title = document.createElement("h2");
  title.textContent = fruit.name;
  title.classList.add("fruit-name");

  // img
  const image = document.createElement("img");
  image.src = `/images/${fruit.name}.jpg`;
  image.alt = `${fruit.name}`;
  image.classList.add("fruit-image");

  //info p
  const info = document.createElement("p");
  info.textContent = `Color: ${fruit.color}, Origin: ${fruit.origin}`;
  info.classList.add("fruit-info");

  //calories p
  const nutrition = document.createElement("p");
  nutrition.textContent = `Calories ${fruit.calories} per 100g`;
  nutrition.classList.add("fruit-nutrition");

  //price p
  const price = document.createElement("p");
  price.textContent = `Price ${fruit.pricePerKg} per kg`;
  price.classList.add("fruit-price");

  // append card contents to the card
  card.append(title, image, info, nutrition, price);
  // append the card to container div

  // randomly decide if a fruit is on sale 50/50 ✅
  const sale = Math.random() > 0.5;
  console.log(sale);

  // if the fruit is on sale change styling on the price paragraph to be grey with a strikethrough
  // if the fruit is on sale, create a new sale p with 50% off the price. give our new p a class for styling

  if (sale) {
    price.classList.add("strikethrough");
    saleParagraph = document.createElement("p");
    saleParagraph.textContent = `Sale price: ${fruit.pricePerKg / 2}`;
    saleParagraph.classList.add("sale");
    card.append(saleParagraph);
  }

  container.append(card);
}
