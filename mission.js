
let name = prompt("Enter your name:");
let age = Number(prompt("Enter your age:"));
let favoritePlanet = prompt("Enter your favorite planet:");

alert(`Welcome ${name}! At ${age}, you're ready to explore ${favoritePlanet}! 🚀`);


let supplies = ['Fuel Tank', 'Oxygen Cylinder', 'Food Pack', 'Space Suit'];

let spaceship = {
  'Fuel Tank': { quantity: 3, status: 'full' },
  'Oxygen Cylinder': { quantity: 5, status: 'full' },
  'Food Pack': { quantity: 10, status: 'ready' },
  'Space Suit': { quantity: 2, status: 'ready' }
};

let missionPoints = 0;


for (let i = 3; i > 0; i--) {
  alert(`Mission starts in ${i}...`);
}
alert("🚀 Mission Started!");



for (let i = 1; i <= 3; i++) {
  let accept = prompt(`Mission ${i}: A new task is available! Accept? (yes/no)`).toLowerCase();

  if (accept === "yes") {

    
    let supplyList = supplies.map(item => `- ${item}`).join("\n");
    let choice = prompt(`Available supplies:\n${supplyList}\n\nWhich one do you want to use?`);

    if (spaceship[choice]) {

      if (spaceship[choice].quantity > 0) {
        spaceship[choice].quantity--;
        missionPoints += 10;

        alert(`✅ You used ${choice}. Mission successful!\nPoints +10 ⭐`);
      } else {
        alert("❌ Not enough supplies!");
      }

    } else {
      alert("⚠️ Invalid supply!");
    }

  } else {
    alert("⏭️ Mission skipped.");
  }
}


function refillSupply(itemName, amount) {
  if (spaceship[itemName]) {
    spaceship[itemName].quantity += amount;
    alert(`🔄 ${itemName} refilled by ${amount}`);
  } else {
    alert("⚠️ Invalid item!");
  }
}


for (let i = 1; i <= 3; i++) {
  let item = prompt("Enter supply name to refill:").toLowerCase();
  let amount = Number(prompt("Enter amount to add:"));

  
  item = item.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

  refillSupply(item, amount);
}


let report = "📊 Mission Report:\n\n";


for (let item in spaceship) {
  let { quantity, status } = spaceship[item];
  report += `${item} → Quantity: ${quantity}, Status: ${status}\n`;
}

report += `\n⭐ Total Points: ${missionPoints}\n`;

alert(report);


alert(`🎉 Great job, ${name}! You completed 3 missions and earned ${missionPoints} points! 🚀`);