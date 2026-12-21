// Pawpals - funksionet kryesore te aplikacionit

const defaultAnimals = [
  {
    id: 1,
    name: "Max",
    type: "Qen",
    age: 2,
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Mjalt",
    type: "Mace",
    age: 1,
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Milo",
    type: "Qen",
    age: 3,
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Mochi",
    type: "Mace",
    age: 2,
    image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=700&q=80"
  }
];

let animals = JSON.parse(localStorage.getItem("pawpals-animals")) || defaultAnimals;
// Perditeso emrat e kafsheve shembull edhe nese jane ruajtur ne shfletues me emrat e vjeter.
const updatedNames = {
  Bubi: "Max", Arti: "Max",
  Mimi: "Mjalt", Pufi: "Mjalt",
  Luli: "Milo", Roki: "Milo",
  Luna: "Mochi", Bora: "Mochi"
};
animals = animals.map(function(animal) {
  if (updatedNames[animal.name]) {
    return { ...animal, name: updatedNames[animal.name] };
  }
  return animal;
});
saveInitialNames();

function saveInitialNames() {
  localStorage.setItem("pawpals-animals", JSON.stringify(animals));
}
let requests = JSON.parse(localStorage.getItem("pawpals-requests")) || [];
let currentFilter = "all";

const animalList = document.getElementById("animal-list");
const searchInput = document.getElementById("search-input");
const emptyMessage = document.getElementById("empty-message");
const adoptionDialog = document.getElementById("adoption-dialog");

// Ruaj te dhenat ne localStorage.
function saveData() {
  localStorage.setItem("pawpals-animals", JSON.stringify(animals));
  localStorage.setItem("pawpals-requests", JSON.stringify(requests));
}

// Krijo nje element HTML dhe vendos tekstin ne menyre te sigurt.
function createTextElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// Shfaq kafshet sipas kerkimit dhe filtrit.
function showAnimals() {
  animalList.replaceChildren();

  const searchText = searchInput.value.toLowerCase().trim();

  const filteredAnimals = animals.filter(function(animal) {
    const matchesName = animal.name.toLowerCase().includes(searchText);
    const matchesType = currentFilter === "all" || animal.type === currentFilter;
    return matchesName && matchesType;
  });

  filteredAnimals.forEach(function(animal) {
    const card = document.createElement("article");
    card.className = "animal-card";

    let animalVisual;
    if (animal.image) {
      animalVisual = document.createElement("img");
      animalVisual.src = animal.image;
      animalVisual.alt = "Fotografia e kafshës " + animal.name;
      animalVisual.loading = "lazy";
    } else {
      animalVisual = createTextElement("div", "animal-placeholder", animal.type === "Qen" ? "🐶" : "🐱");
      animalVisual.setAttribute("role", "img");
      animalVisual.setAttribute("aria-label", animal.type === "Qen" ? "Ilustrim qeni" : "Ilustrim maceje");
    }

    const info = document.createElement("div");
    info.className = "animal-info";
    info.appendChild(createTextElement("h3", "", animal.name));
    info.appendChild(createTextElement("p", "animal-meta", animal.type + " · " + animal.age + " vjeç"));
    info.appendChild(createTextElement("span", "status", "Në kërkim të shtëpisë"));

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const adoptButton = createTextElement("button", "adopt-button", "Adopto");
    adoptButton.type = "button";
    adoptButton.addEventListener("click", function() {
      openAdoptionForm(animal);
    });

    const deleteButton = createTextElement("button", "delete-button", "Fshij");
    deleteButton.type = "button";
    deleteButton.setAttribute("aria-label", "Fshij " + animal.name);
    deleteButton.addEventListener("click", function() {
      deleteAnimal(animal.id);
    });

    actions.append(adoptButton, deleteButton);
    info.appendChild(actions);
    card.append(animalVisual, info);
    animalList.appendChild(card);
  });

  emptyMessage.hidden = filteredAnimals.length !== 0;
  updateStatistics();
}

// Perditeso statistikat ne faqe.
function updateStatistics() {
  document.getElementById("total-count").textContent = animals.length;
  document.getElementById("available-count").textContent = animals.length;
  document.getElementById("request-count").textContent = requests.length;
}

// Kerko kafshe sipas emrit.
searchInput.addEventListener("input", showAnimals);

// Aktivizo filtrat per qen dhe mace.
document.querySelectorAll(".filter-button").forEach(function(button) {
  button.addEventListener("click", function() {
    currentFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach(function(item) {
      item.classList.remove("active");
    });
    button.classList.add("active");
    showAnimals();
  });
});

// Lexo dhe zvogelo fotografinë e zgjedhur nga telefoni ose kompjuteri.
const animalPhotoInput = document.getElementById("animal-photo");

function preparePhoto(file) {
  return new Promise(function(resolve, reject) {
    const photoUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = function() {
      const maxSize = 900;
      const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(photoUrl);
      resolve(canvas.toDataURL("image/jpeg", 0.75));
    };

    image.onerror = function() {
      URL.revokeObjectURL(photoUrl);
      reject(new Error("Fotografia nuk mund të lexohet."));
    };

    image.src = photoUrl;
  });
}

// Shto kafshë të re. Fotografia është e detyrueshme.
document.getElementById("animal-form").addEventListener("submit", async function(event) {
  event.preventDefault();

  const name = document.getElementById("animal-name").value.trim();
  const type = document.getElementById("animal-type").value;
  const age = Number(document.getElementById("animal-age").value);
  const message = document.getElementById("animal-message");
  const photoFile = animalPhotoInput.files[0];

  if (name === "" || age < 0 || age > 30 || !Number.isInteger(age)) {
    message.textContent = "Kontrollo emrin dhe moshën e kafshës.";
    return;
  }

  if (!photoFile) {
    message.textContent = "Duhet të zgjedhësh një fotografi për kafshën.";
    animalPhotoInput.focus();
    return;
  }

  if (!photoFile.type.startsWith("image/")) {
    message.textContent = "Zgjidh një skedar fotografie.";
    return;
  }

  let animalAdded = false;
  try {
    const photo = await preparePhoto(photoFile);
    const newAnimal = {
      id: Date.now(),
      name: name,
      type: type,
      age: age,
      image: photo
    };

    animals.push(newAnimal);
    animalAdded = true;
    saveData();
    showAnimals();
    this.reset();
    document.getElementById("animal-age").value = 1;
    message.textContent = "Kafsha u shtua me sukses!";
  } catch (error) {
    if (animalAdded) animals.pop();
    message.textContent = "Fotografia nuk u ruajt. Provo një fotografi tjetër.";
  }
});

// Fshij nje kafshe nga lista.
function deleteAnimal(id) {
  const confirmed = confirm("A dëshiron ta fshish këtë kafshë nga lista?");
  if (!confirmed) return;

  animals = animals.filter(function(animal) {
    return animal.id !== id;
  });

  saveData();
  showAnimals();
}

// Hap formularin e adoptimit.
function openAdoptionForm(animal) {
  document.getElementById("adoption-animal-id").value = animal.id;
  document.getElementById("selected-animal").textContent = "Kërkesa për: " + animal.name;
  document.getElementById("adoption-message").textContent = "";
  adoptionDialog.showModal();
}

document.getElementById("close-dialog").addEventListener("click", function() {
  adoptionDialog.close();
});

// Ruaj kerkesen per adoptim.
document.getElementById("adoption-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const animalId = Number(document.getElementById("adoption-animal-id").value);
  const name = document.getElementById("adopter-name").value.trim();
  const email = document.getElementById("adopter-email").value.trim();
  const phone = document.getElementById("adopter-phone").value.trim();
  const message = document.getElementById("adoption-message");

  if (!name || !email || !phone) {
    message.textContent = "Ju lutem plotësoni të gjitha fushat.";
    return;
  }

  requests.push({
    id: Date.now(),
    animalId: animalId,
    name: name,
    email: email,
    phone: phone,
    date: new Date().toLocaleDateString("sq-AL")
  });

  saveData();
  updateStatistics();
  message.textContent = "Kërkesa u regjistrua! Faleminderit.";
  this.reset();
  setTimeout(function() {
    adoptionDialog.close();
  }, 1400);
});

// Shfaq kafshet kur hapet aplikacioni.
showAnimals();
