// --- Variabel State Game ---
let coins = 0;
let clickPower = 1; 
let currentCharacter = '🐢'; 

// --- Definisi Item ---
const TOOLS = [
    { id: 'bulu', name: "Bulu", power: 2, cost: 10, owned: false, description: "Kekuatan klik: 2x" },
    { id: 'cangkul', name: "Cangkul Kecil", power: 5, cost: 50, owned: false, description: "Kekuatan klik: 5x" },
    { id: 'super-net', name: "Jaring Super", power: 10, cost: 200, owned: false, description: "Kekuatan klik: 10x" }
];

const CHARACTERS = [
    { id: 'turtle', name: "Kura-kura", emoji: '🐢', cost: 0, owned: true, description: "Karakter awal." },
    { id: 'capybara', name: "Capybara", emoji: '🐹', cost: 50, owned: false, description: "Hewan sosial yang santai." },
    { id: 'cat', name: "Kucing Lucu", emoji: '🐈', cost: 150, owned: false, description: "Si anggun yang malas." },
    { id: 'dog', name: "Anjing Gembira", emoji: '🐕', cost: 300, owned: false, description: "Selalu bersemangat mengumpulkan koin." },
    { id: 'squirrel', name: "Tupai Imut", emoji: '🐿️', cost: 500, owned: false, description: "Lincah dan cepat." }
];

// --- Elemen DOM ---
const coinCountElement = document.getElementById('coin-count');
const homeCoinCountElement = document.getElementById('home-coin-count'); // Elemen koin di Home Screen
const clickPowerElement = document.getElementById('click-power');
const characterButton = document.getElementById('character-button');
const toolItemsContainer = document.getElementById('tool-items');
const characterItemsContainer = document.getElementById('character-items');
const screens = document.querySelectorAll('.game-screen');

// --- Fungsi Utama ---

/**
 * Memperbarui tampilan statistik (koin, kekuatan klik, dan karakter) di semua layar
 */
function updateUI() {
    // 1. Perbarui koin di Play Screen
    coinCountElement.textContent = coins;
    
    // 2. Perbarui koin di Home Screen
    homeCoinCountElement.textContent = coins; 

    // 3. Perbarui Kekuatan Klik
    clickPowerElement.textContent = clickPower;
    
    // 4. Perbarui Tampilan Karakter
    characterButton.textContent = currentCharacter;
    
    // 5. Perbarui status Shop (untuk mengaktifkan/menonaktifkan tombol beli)
    renderShop();
}

/**
 * Logika saat karakter diklik
 */
function clickCharacter() {
    coins += clickPower;
    updateUI(); 
    
    // Feedback visual
    characterButton.style.transform = 'scale(0.9)';
    setTimeout(() => {
        characterButton.style.transform = 'scale(1)';
    }, 100);
}

/**
 * Menampilkan layar tertentu dan menyembunyikan yang lain
 */
function showScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId + '-screen').classList.add('active');

    // Pastikan UI diperbarui (terutama koin di Home Screen)
    updateUI();
}

// --- Fungsi Shop (Toko) (Tetap Sama) ---

function renderShop() {
    toolItemsContainer.innerHTML = '';
    TOOLS.forEach((item, index) => {
        const itemDiv = createShopItem(item, 'tool', index);
        toolItemsContainer.appendChild(itemDiv);
    });

    characterItemsContainer.innerHTML = '';
    CHARACTERS.forEach((item, index) => {
        const itemDiv = createShopItem(item, 'character', index);
        characterItemsContainer.appendChild(itemDiv);
    });
}

function createShopItem(item, type, index) {
    const itemDiv = document.createElement('div');
    itemDiv.className = `shop-item ${item.owned ? 'owned' : ''}`;
    
    const infoHtml = type === 'tool' 
        ? `<span class="power">${item.description}</span><br><strong>Poin/Klik: ${item.power}</strong>`
        : `<span class="power">Emoji: ${item.emoji}</span><br><strong>${item.name}</strong>`;

    itemDiv.innerHTML = `<div class="shop-item-info">${infoHtml}</div>`;
    
    const buyButton = document.createElement('button');
    
    if (item.owned) {
        buyButton.textContent = (type === 'character' && currentCharacter === item.emoji) ? "Aktif" : (type === 'character' ? "Ganti" : "Dimiliki");
        buyButton.disabled = type === 'tool'; // Hanya alat yang disable permanen jika dimiliki
        if (type === 'character' && currentCharacter !== item.emoji) {
             buyButton.onclick = () => buyItem(type, index); // Boleh klik untuk ganti
             buyButton.disabled = false;
        }
    } else {
        buyButton.textContent = `Beli (${item.cost} Koin)`;
        buyButton.disabled = coins < item.cost;
        buyButton.onclick = () => buyItem(type, index);
    }

    itemDiv.appendChild(buyButton);
    return itemDiv;
}

function buyItem(type, index) {
    let item, itemsArray = (type === 'tool') ? TOOLS : CHARACTERS;
    item = itemsArray[index];

    if (coins >= item.cost && !item.owned) {
        coins -= item.cost;
        item.owned = true;
        
        if (type === 'tool') {
            clickPower = item.power;
            alert(`Berhasil membeli ${item.name}! Kekuatan klik Anda sekarang ${clickPower}.`);
        } else if (type === 'character') {
            currentCharacter = item.emoji;
            alert(`Berhasil membeli karakter ${item.name}! Tampilan Anda sekarang ${currentCharacter}.`);
        }
        updateUI();
    } else if (item.owned && type === 'character' && currentCharacter !== item.emoji) {
        // Ganti Karakter (gratis jika sudah dibeli)
        currentCharacter = item.emoji;
        updateUI();
        alert(`Mengganti karakter ke ${item.name} ${item.emoji}.`);
    } else if (!item.owned) {
        alert("Koin tidak cukup!");
    } else {
        // Alat yang sudah dimiliki
        alert("Anda sudah memiliki alat ini.");
    }
}


// --- Inisialisasi Game ---
function initGame() {
    updateUI(); // Tampilkan koin dan power awal, serta render toko
    showScreen('home'); // Mulai di Home Screen
}
// Fungsi initGame dipanggil dari body onload di HTML