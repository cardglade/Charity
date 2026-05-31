// Page-specific logic for Adopt & Love

// Example dataset (you can load from your API later if needed)
const pets = [
  {
    id: "PET-0001",
    name: "Buddy",
    species: "Dog",
    age: "2 years",
    sex: "Male",
    size: "Medium",
    color: "Brown",
    bio: "A 2-year-old brown male dog, gentle and playful.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$150",
    image: "https://i.pinimg.com/736x/7c/87/2f/7c872ffcd9cdc316bd96c4b00903f091.jpg",
    desc: "Loves to play fetch and is great with kids."
  },
  {
    id: "PET-0002",
    name: "Luna",
    species: "Cat",
    age: "1 year",
    sex: "Female",
    size: "Small",
    color: "Black",
    bio: "A 1-year-old black female cat, shy and affectionate.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$100",
    image: "https://i.pinimg.com/736x/07/4d/7b/074d7b5b826b76005c566e1935fc49ee.jpg",
    desc: "Looking for a quiet home where she can relax."
  },
  {
    id: "PET-0003",
    name: "Rocky",
    species: "Dog",
    age: "4 years",
    sex: "Male",
    size: "Large",
    color: "Gray",
    bio: "A 4-year-old gray male dog, loyal and energetic.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$200",
    image: "https://i.pinimg.com/1200x/f5/72/7f/f5727f8ebf5726e36821eff8b53a780b.jpg",
    desc: "Perfect for an active family or individual."
  },
  {
    id: "PET-0004",
    name: "Milo",
    species: "Dog",
    age: "3 years",
    sex: "Male",
    size: "Small",
    color: "White",
    bio: "A 3-year-old white male dog, cheerful and friendly.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$150",
    image: "https://i.pinimg.com/736x/c8/13/19/c81319097f934c0509c8207ae9e7c421.jpg",
    desc: "Gets along well with other pets."
  },
  {
    id: "PET-0005",
    name: "Daisy",
    species: "Cat",
    age: "4 years",
    sex: "Female",
    size: "Medium",
    color: "Orange",
    bio: "A 4-year-old orange female cat, curious and sweet.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$100",
    image: "https://i.pinimg.com/736x/14/6f/fe/146ffe742764ea157381724073d5bf9d.jpg",
    desc: "Enjoys sunbathing and a good nap."
  },

  /* -----------------
     Generated entries
     ----------------- */
  {
    id: "PET-0006",
    name: "Max",
    species: "Dog",
    age: "1 year",
    sex: "Male",
    size: "Small",
    color: "Black",
    bio: "A playful black male puppy with lots of energy.",
    vaccinated: true,
    microchipped: true,
    neutered: false,
    documents: true,
    fee: "$120",
    image: "https://i.pinimg.com/736x/4f/35/8d/4f358d6907b38e1eb33400be2c5b1507.jpg",
    desc: "Loves running around the yard."
  },
  {
    id: "PET-0007",
    name: "Cleo",
    species: "Cat",
    age: "3 years",
    sex: "Female",
    size: "Medium",
    color: "Gray",
    bio: "A calm gray female cat, perfect lap companion.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$110",
    image: "https://i.pinimg.com/736x/4a/b3/92/4ab3928bfe58d016fdeba4e61e624e7e.jpg",
    desc: "She enjoys quiet evenings indoors."
  },
  {
    id: "PET-0008",
    name: "Charlie",
    species: "Dog",
    age: "5 years",
    sex: "Male",
    size: "Large",
    color: "Golden",
    bio: "A loyal golden retriever, very friendly.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$220",
    image: "https://i.pinimg.com/1200x/f1/22/b5/f122b511e91029f5ec27e5d43abbc19e.jpg",
    desc: "Great with children and other dogs."
  },
  {
    id: "PET-0009",
    name: "Nala",
    species: "Cat",
    age: "2 years",
    sex: "Female",
    size: "Small",
    color: "White",
    bio: "A sweet white female cat, curious and gentle.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$100",
    image: "https://i.pinimg.com/736x/89/a8/16/89a816c822e6331e30a80091ebb70538.jpg",
    desc: "She likes cozy blankets and sunny spots."
  },
  {
    id: "PET-0010",
    name: "Cooper",
    species: "Dog",
    age: "2 years",
    sex: "Male",
    size: "Medium",
    color: "Brown",
    bio: "Energetic brown male dog, eager to please.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$180",
    image: "https://i.pinimg.com/736x/49/dc/89/49dc89d21bc866d5cbc7aaa3e4b40b40.jpg",
    desc: "Loves long walks and treats."
  },
  {
    id: "PET-0011",
    name: "Oliver",
    species: "Cat",
    age: "1 year",
    sex: "Male",
    size: "Small",
    color: "Tabby",
    bio: "A curious tabby male cat who loves climbing.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$90",
    image: "https://i.pinimg.com/736x/8c/a0/73/8ca073104b0f515ba171221d86e913b5.jpg",
    desc: "Always exploring new spots around the house."
  },
  {
    id: "PET-0012",
    name: "Bella",
    species: "Dog",
    age: "3 years",
    sex: "Female",
    size: "Medium",
    color: "Beige",
    bio: "A gentle beige female dog, friendly with kids.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$160",
    image: "https://i.pinimg.com/1200x/a0/48/05/a04805e228636c54e298ab097acc7a63.jpg",
    desc: "Loves cuddles and belly rubs."
  },
  {
    id: "PET-0013",
    name: "Simba",
    species: "Cat",
    age: "2 years",
    sex: "Male",
    size: "Medium",
    color: "Orange",
    bio: "An orange tabby male cat, playful and alert.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$100",
    image: "https://i.pinimg.com/736x/2b/9b/03/2b9b0367425198b4dacea559f8549ccb.jpg",
    desc: "Enjoys chasing toys and lounging in sunbeams."
  },
  {
    id: "PET-0014",
    name: "Zoey",
    species: "Dog",
    age: "4 years",
    sex: "Female",
    size: "Small",
    color: "White",
    bio: "A small white female dog, loyal and loving.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$140",
    image: "https://i.pinimg.com/736x/cb/3c/29/cb3c29c51accfcb2da4bf25090bac133.jpg",
    desc: "Best companion for calm households."
  },
  {
    id: "PET-0015",
    name: "Jack",
    species: "Dog",
    age: "5 years",
    sex: "Male",
    size: "Large",
    color: "Black",
    bio: "A 5-year-old black male dog, protective and kind.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$200",
    image: "https://i.pinimg.com/736x/9e/43/6e/9e436e5e3fd9b68d8bfd696372473dab.jpg",
    desc: "Perfect for families who love security and loyalty."
  },
  {
    id: "PET-0016",
    name: "Misty",
    species: "Cat",
    age: "3 years",
    sex: "Female",
    size: "Small",
    color: "Gray",
    bio: "A soft gray female cat with a gentle nature.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$100",
    image: "https://i.pinimg.com/1200x/b3/b3/ae/b3b3ae6e816b905cfb98f90c6d0f9285.jpg",
    desc: "Loves to nap on laps."
  },
  {
    id: "PET-0017",
    name: "Duke",
    species: "Dog",
    age: "2 years",
    sex: "Male",
    size: "Medium",
    color: "Golden",
    bio: "A golden male dog with a fun, adventurous spirit.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$170",
    image: "https://i.pinimg.com/1200x/1c/4c/e4/1c4ce44d16c4d649f781b3e5b73d7cc7.jpg",
    desc: "Loves to run and fetch outdoors."
  },
  {
    id: "PET-0018",
    name: "Mochi",
    species: "Cat",
    age: "1 year",
    sex: "Female",
    size: "Small",
    color: "Calico",
    bio: "A playful calico female cat with lots of energy.",
    vaccinated: true,
    microchipped: true,
    neutered: false,
    documents: true,
    fee: "$95",
    image: "https://i.pinimg.com/1200x/65/cb/0c/65cb0c7403ed629327b3aabdb0b24b51.jpg",
    desc: "Enjoys climbing cat trees."
  },
  {
    id: "PET-0019",
    name: "Rex",
    species: "Dog",
    age: "3 years",
    sex: "Male",
    size: "Large",
    color: "Brown",
    bio: "A protective brown male dog, great for families.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$190",
    image: "https://i.pinimg.com/1200x/d0/bb/c6/d0bbc6b0a074df034bbd23f67b8dd890.jpg",
    desc: "Enjoys guarding the house and playing ball."
  },
  {
    id: "PET-0020",
    name: "Chloe",
    species: "Cat",
    age: "2 years",
    sex: "Female",
    size: "Small",
    color: "Black",
    bio: "A sweet black female cat who is affectionate and calm.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$100",
    image: "https://i.pinimg.com/736x/97/0f/4a/970f4aee950d35a0e91f6d9e50d646f5.jpg",
    desc: "She loves cuddles and cozy spots."
  },
  {
    id: "PET-0021",
    name: "Toby",
    species: "Dog",
    age: "1 year",
    sex: "Male",
    size: "Small",
    color: "White",
    bio: "A cheerful white male puppy, full of energy.",
    vaccinated: true,
    microchipped: true,
    neutered: false,
    documents: true,
    fee: "$130",
    image: "https://i.pinimg.com/736x/87/27/87/872787d95783a93eab49bf77105a2629.jpg",
    desc: "Loves to chew toys and play in the yard."
  },
  {
    id: "PET-0022",
    name: "Lily",
    species: "Cat",
    age: "4 years",
    sex: "Female",
    size: "Medium",
    color: "White & Gray",
    bio: "A white and gray female cat, calm and mature.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$105",
    image: "https://i.pinimg.com/1200x/2a/48/29/2a4829f73c4a72d72b8a46ed920a1298.jpg",
    desc: "Prefers quiet homes with gentle owners."
  },
  {
    id: "PET-0023",
    name: "Oscar",
    species: "Dog",
    age: "6 years",
    sex: "Male",
    size: "Large",
    color: "Black & Brown",
    bio: "An older black and brown male dog, very loyal.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$210",
    image: "https://i.pinimg.com/736x/96/e0/f7/96e0f736cd86989cce63c20dcc420131.jpg",
    desc: "Best for families who love big dogs."
  },
  {
    id: "PET-0024",
    name: "Mimi",
    species: "Cat",
    age: "2 years",
    sex: "Female",
    size: "Small",
    color: "Beige",
    bio: "A beige female cat with a calm temperament.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$100",
    image: "https://i.pinimg.com/1200x/ea/6a/45/ea6a458aa2fb7a5714e2d09887277731.jpg",
    desc: "Enjoys window watching and soft beds."
  },
  {
    id: "PET-0025",
    name: "Zeus",
    species: "Dog",
    age: "2 years",
    sex: "Male",
    size: "Medium",
    color: "Gray",
    bio: "A strong gray male dog, playful and obedient.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$180",
    image: "https://i.pinimg.com/736x/62/e2/d6/62e2d6017370e283d9aa9d932e6bb4d4.jpg",
    desc: "Enjoys running and active play."
  },
  {
    id: "PET-0026",
    name: "Sasha",
    species: "Cat",
    age: "1 year",
    sex: "Female",
    size: "Small",
    color: "Black & White",
    bio: "A black and white female cat, very curious.",
    vaccinated: true,
    microchipped: true,
    neutered: false,
    documents: true,
    fee: "$95",
    image: "https://i.pinimg.com/1200x/1a/db/5d/1adb5dbade2e312b9dacdb0417e1ec7e.jpg",
    desc: "Loves exploring and chasing toys."
  },
  {
    id: "PET-0027",
    name: "Bentley",
    species: "Dog",
    age: "3 years",
    sex: "Male",
    size: "Large",
    color: "Brown",
    bio: "A large brown male dog, affectionate and loyal.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$200",
    image: "https://i.pinimg.com/1200x/6d/e8/1b/6de81b890ae186ec443899b313faa458.jpg",
    desc: "Loves car rides and long walks."
  },
  {
    id: "PET-0028",
    name: "Willow",
    species: "Cat",
    age: "5 years",
    sex: "Female",
    size: "Medium",
    color: "Gray & White",
    bio: "A mature gray and white female cat, calm and wise.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$110",
    image: "https://i.pinimg.com/736x/b0/4c/32/b04c32a9ac7a72853f3df81ca279a3cd.jpg",
    desc: "She loves a peaceful environment."
  },
  {
    id: "PET-0029",
    name: "Finn",
    species: "Dog",
    age: "1 year",
    sex: "Male",
    size: "Small",
    color: "White & Brown",
    bio: "A playful small dog, white and brown male.",
    vaccinated: true,
    microchipped: true,
    neutered: false,
    documents: true,
    fee: "$130",
    image: "https://i.pinimg.com/1200x/ce/fb/20/cefb2035b155418881604fec111f984a.jpg",
    desc: "Full of energy and loves company."
  },
  {
    id: "PET-0030",
    name: "Sophie",
    species: "Cat",
    age: "3 years",
    sex: "Female",
    size: "Small",
    color: "Calico",
    bio: "A 3-year-old calico female cat, affectionate and playful.",
    vaccinated: true,
    microchipped: true,
    neutered: true,
    documents: true,
    fee: "$100",
    image: "https://i.pinimg.com/736x/d8/50/ee/d850ee21b01cc1c256c03673cb6cf856.jpg",
    desc: "Loves affection and gentle play."
  }
];

function renderPets(list = pets) {
  const grid = document.getElementById('adopt-grid');
  if (!grid) return;

  grid.innerHTML = '';
  list.forEach(p => {
    const item = document.createElement('div');
    item.className = 'gallery-tem';

    item.innerHTML = `
      <div class="parent">
      <div class="parent3">
              <span class="text2">${p.bio}</span>
      <div class="adopt-badges">
              ${p.vaccinated ? '<span class="badge">Vaccinated</span>' : ''}
              ${p.microchipped ? '<span class="badge">Microchipped</span>' : ''}
              ${p.neutered ? '<span class="badge">Neutered</span>' : ''}
              ${p.documents ? '<span class="badge">Full Docs</span>' : ''}
            </div>
      </div>
        <div class="card">
        <div class="parent2">
        <!-- pet image -->
          <img class="pet-thumb" src="${p.image}" alt="${p.name}">
          <div>
          <!-- decorative circles/logo -->
          <div class="logo">
            <span class="circle circle1"></span>
            <span class="circle circle2"></span>
            <span class="circle circle3"></span>
            <span class="circle circle4">
              <span class="price">${p.fee}</span>
            </span>
          </div>

          <!-- bottom actions -->
          <div class="bottom">
            <div class="social-buttons-container">
              <span class="title2">${p.name}</span>
            </div>

            <div class="view-more">
              <!-- IMPORTANT: keep .adopt-btn for your existing modal logic -->
              <button
                class="view-more-button adopt-btn"
                data-id="${p.id}"
                data-name="${p.name}"
                data-image="${p.image}"
                data-meta="${p.age} • ${p.sex} • ${p.size} • ${p.color}"
                data-desc="${p.desc}"
                data-vaccinated="${p.vaccinated}"
                data-microchipped="${p.microchipped}"
                data-neutered="${p.neutered}"
                data-documents="${p.documents}"
                data-fee="${p.fee}"
              >Adopt Now</button>
              </div>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(item);
  });
}

function openModalFromButton(btn) {
  const modal = document.getElementById('adopt-modal');
  if (!modal) return;

  // Populate
  const img = document.getElementById('modal-pet-image');
  if (img) img.src = btn.dataset.image || '';
  const name = document.getElementById('modal-pet-name');
  if (name) name.textContent = btn.dataset.name || '';
  const meta = document.getElementById('modal-pet-meta');
  if (meta) meta.textContent = btn.dataset.meta || '';
  const desc = document.getElementById('modal-pet-desc');
  if (desc) desc.textContent = btn.dataset.desc || '';
  const fee = document.getElementById('modal-pet-fee');
  if (fee) fee.textContent = btn.dataset.fee || '';
  const idInput = document.getElementById('form-pet-id');
  if (idInput) idInput.value = btn.dataset.id || '';

  // Badges in modal
  toggleBadge('badge-vaccinated', btn.dataset.vaccinated === 'true');
  toggleBadge('badge-microchipped', btn.dataset.microchipped === 'true');
  toggleBadge('badge-neutered', btn.dataset.neutered === 'true');
  toggleBadge('badge-docs', btn.dataset.documents === 'true');

  // Show
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}

function toggleBadge(id, on) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = on ? 'inline-block' : 'none';
}

function closeModal() {
  const modal = document.getElementById('adopt-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

function bindEvents() {
  // Handle form submit
  const form = document.getElementById('adoption-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Your adoption request has been received. We will contact you shortly with next steps and documentation.');
      form.reset();
      closeModal();
    });
  }

  // Simple search (keeps your existing #search-bar)
  const search = document.getElementById('search-bar');
  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      const filtered = pets.filter(p =>
        (p.name + ' ' + p.species + ' ' + p.age + ' ' + p.sex + ' ' + p.size + ' ' + p.color)
          .toLowerCase()
          .includes(q)
      );
      renderPets(q ? filtered : pets);
    });
  }
}

// Init
renderPets();
bindEvents();
handleDeepLink();


function openPetCard(pet) {
  // Remove if an overlay already exists
  const oldOverlay = document.getElementById("pet-overlay");
  if (oldOverlay) oldOverlay.remove();

  // Create overlay
  const overlay = document.createElement("div");
  overlay.id = "pet-overlay";
  overlay.innerHTML = `
    <div class="pet-card">
      
      <!-- Left side (Image) -->
      <div class="pet-card-image">
        <img src="${pet.image}" alt="${pet.name}">
      </div>

      <!-- Right side (Details) -->
      <div class="pet-card-details">
        
        <!-- Sticky header -->
        <div class="pet-card-header">
          <h2 class="pet-name">${pet.name}</h2>
          <button class="close-card" id="close-pet-card">&times;</button>
        </div>

        <!-- Subtitle -->
        <div class="section-block">
          <h3><i class="fa-solid fa-id-card"></i> Profile</h3>
          <p class="pet-subtitle">
            <i class="fa-solid fa-paw"></i> ${pet.species} • 
            <i class="fa-solid fa-cake-candles"></i> ${pet.age} • 
            <i class="fa-solid fa-venus-mars"></i> ${pet.sex}
          </p>
        </div>

        <!-- Info grid -->
        <div class="section-block">
          <h3><i class="fa-solid fa-shapes"></i> Attributes</h3>
          <div class="info-grid">
            <div><i class="fa-solid fa-ruler-vertical"></i> <span class="label">Size:</span><span class="value">${pet.size}</span></div>
            <div><i class="fa-solid fa-palette"></i> <span class="label">Color:</span><span class="value">${pet.color}</span></div>
          </div>
        </div>

        <!-- About (desc) -->
        <div class="bio-section">
          <h3><i class="fa-solid fa-info-circle"></i> About</h3>
          <p>${pet.desc}</p>
        </div>

        <!-- Description (bio) -->
        <div class="desc-section">
          <h3><i class="fa-solid fa-book-open"></i> Description</h3>
          <p>${pet.bio}</p>
        </div>

        <!-- Badges -->
        <div class="section-block">
          <h3><i class="fa-solid fa-certificate"></i> Health & Docs</h3>
          <div class="pet-card-badges">
            ${pet.vaccinated ? '<span class="badge"><i class="fa-solid fa-syringe"></i> Vaccinated</span>' : ''}
            ${pet.microchipped ? '<span class="badge"><i class="fa-solid fa-microchip"></i> Microchipped</span>' : ''}
            ${pet.neutered ? '<span class="badge"><i class="fa-solid fa-scissors"></i> Neutered</span>' : ''}
            ${pet.documents ? '<span class="badge"><i class="fa-solid fa-file-alt"></i> Full Docs</span>' : ''}
          </div>
        </div>

        <!-- Fee -->
        <div class="section-block">
          <h3><i class="fa-solid fa-hand-holding-heart"></i> Adoption Support</h3>
          <p class="pet-card-fee">Adoption Fee: <span>${pet.fee}</span></p>
          <p class="fee-note">
            <i class="fa-solid fa-circle-info"></i> Adoption fees are not payments for pets. 
            They are charitable contributions that help us continue rescuing and rehabilitating animals. 
            Once the adoption fee is processed, your new companion is reserved for you and delivered within the estimated timeframe provided by the system.
          </p>
        </div>

        <!-- Action -->
        <a href="adopt-form.html?pet=${pet.id}" class="proceed-btn"><i class="fa-solid fa-heart"></i> Proceed to Adopt</a>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Close action
  document.getElementById("close-pet-card").addEventListener("click", () => {
    overlay.remove();
  });
}


// Bind adopt button clicks
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".adopt-btn");
  if (btn) {
    const pet = pets.find(p => String(p.id) === String(btn.dataset.id));
    if (pet) openPetCard(pet);
  }
});

// Optional: deep-link ?pet=ID to open modal on load
function handleDeepLink() {
  const params = new URLSearchParams(window.location.search);
  const petId = params.get('pet');
  if (!petId) return;

  const pet = pets.find(p => String(p.id) === String(petId));
  if (pet) openPetCard(pet);
}

// Run deep link on load
document.addEventListener("DOMContentLoaded", handleDeepLink);

