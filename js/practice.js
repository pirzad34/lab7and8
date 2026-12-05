// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}


// Task 1: Variables
const name = "Syed Hassan";
const city = "Mississauga"
let visits = 0;

visits = visits + 1;

show(`Hello, ${name} from ${city}. Visits: ${visits}`);

// Task 2: Function and if (ticketLabel)

function ticketLabel(age) {
    if (age < 12) {
        return "Child";
    } else if (age < 65) {
        return "Adult";
    } else {
        return "Senior";
    }
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);


// Task 3: Array of places

const places = ["Toronto", "Mississauga", "Hamilton", "Oakville", "Milton"];

show(`Number of places: ${places.length}`);

show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
    show(place);
}

// Task 4: Array of objects

const objects = [
    { title: "Latte", category: "Drink", price: 4 },
    { title: "Hot Dog", category: "Food", price: 8 },
    { title: "Chips", category: "Snack", price: 2 },
    { title: "Water", category: "Drink", price: 1 }
];

for (const object of objects) {
    show(`${object.title}: $${object.price}`);
}


// Task 5: Function with a loop (totalPrice)

function totalPrice(objects) {
    let total = 0;

    for (const object of objects) {
        total = total + object.price;
    }

    return total;
}

show(`Total: $${totalPrice(objects)}`);
