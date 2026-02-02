// Products Database
const productsData = [
    {
        id: 1,
        name: "Blender ProMix 3000",
        category: "oshxona",
        price: 960000,
        oldPrice: 1200000,
        rating: 4.5,
        reviews: 128,
        image: "./Assets/blendr.png",
        badge: "-20%",
        description: "Professional blender yuqori quvvatli motor bilan. Mevalar, sabzavotlar va muzni tez va oson maydalash uchun ideal.",
        features: [
            "1000W quvvat",
            "5 tezlik rejimi",
            "Plastik idish 1.5L",
            "Muzni maydalash funksiyasi",
            "Pulse tugmasi"
        ]
    },
    {
        id: 2,
        name: "Fen SmartDry 2000W",
        category: "shaxsiy-parvarish",
        price: 450000,
        rating: 4,
        reviews: 87,
        image: "./Assets/fan.jpg",
        badge: "Yangi",
        badgeClass: "new-badge",
        description: "Zamonaviy soch quritgich ionlashtirish texnologiyasi bilan. Sochingizni tez va xavfsiz quritadi.",
        features: [
            "2000W quvvat",
            "Ionlashtirish funksiyasi",
            "3 harorat rejimi",
            "2 tezlik rejimi",
            "Sovuq havo tugmasi"
        ]
    },
    {
        id: 3,
        name: "Mikroto'lqinli pech LG 25L",
        category: "oshxona",
        price: 1850000,
        rating: 5,
        reviews: 203,
        image: "./Assets/mikrovolnovka.png",
        description: "Keng hajmli mikroto'lqinli pech zamonaviy dizayn va funksiyalar bilan. Ovqat tayyorlash va isitish uchun ideal.",
        features: [
            "25L hajm",
            "900W quvvat",
            "Digital boshqaruv",
            "8 ta avtomatik dastur",
            "Qulflash funksiyasi"
        ]
    },
    {
        id: 4,
        name: "Ventilyator CoolBreeze",
        category: "isitish-sovutish",
        price: 520000,
        oldPrice: 800000,
        rating: 4,
        reviews: 156,
        image: "./Assets/ventilatr.png",
        badge: "-35%",
        description: "Kuchli ventilyator uch tezlik rejimi va timer bilan. Issiq yoz kunlarida ideal yechim.",
        features: [
            "50W quvvat",
            "3 tezlik rejimi",
            "Timer 0-7 soat",
            "Aylanadigan bosh",
            "Masofaviy boshqaruv"
        ]
    },
    {
        id: 5,
        name: "Changyutgich Samsung VX500",
        category: "tozalash",
        price: 2450000,
        rating: 4.5,
        reviews: 245,
        image: "./Assets/changyutgich.jpg",
        description: "Professional changyutgich HEPA filtr bilan. Uyingizni chuqur va samarali tozalaydi.",
        features: [
            "2000W quvvat",
            "HEPA H13 filtr",
            "5L chang to'plash idishi",
            "Turbo cho'tka",
            "10m kabel"
        ]
    },
    {
        id: 6,
        name: "Isitgich Artel WarmHome",
        category: "isitish-sovutish",
        price: 1020000,
        oldPrice: 1200000,
        rating: 4,
        reviews: 98,
        image: "./Assets/ariston.png",
        badge: "-15%",
        description: "Samarali elektr isitgich termostat va timer bilan. Xonangizni tez isitadi.",
        features: [
            "2500W quvvat",
            "Avtomatik termostat",
            "24 soatlik timer",
            "Xavfsizlik o'chirish",
            "3 isitish rejimi"
        ]
    },
    {
        id: 7,
        name: "Smart Chiroq Philips Hue",
        category: "smart-home",
        price: 350000,
        rating: 5,
        reviews: 312,
        image: "./Assets/lamp.png",
        badge: "Yangi",
        badgeClass: "new-badge",
        description: "Aqlli LED chiroq 16 million rang bilan. Telefon orqali boshqaring va atmosfera yarating.",
        features: [
            "RGB to'liq rang",
            "Wi-Fi orqali boshqaruv",
            "Ovozli boshqaruv",
            "Uyg'unlikka moslash",
            "10 yil xizmat qilish muddati"
        ]
    },
    {
        id: 8,
        name: "Kofe Mashinasi Delonghi",
        category: "oshxona",
        price: 3200000,
        rating: 4.5,
        reviews: 167,
        image: "./Assets/Automatic-Coffee-Machine.png",
        description: "Professional kofe mashinasi espresso va kapuchino tayyorlash uchun. Har kuni yangi kofe.",
        features: [
            "15 bar bosim",
            "Kapuchino dasturi",
            "1.8L suv idishi",
            "Avtomatik o'chirish",
            "2 finjon bir vaqtda"
        ]
    },
    {
        id: 9,
        name: "Konditsioner LG Dual Inverter",
        category: "isitish-sovutish",
        price: 4200000,
        oldPrice: 5600000,
        rating: 5,
        reviews: 421,
        image: "./Assets/konditsioner.png",
        badge: "-25%",
        description: "Samarali konditsioner dual inverter texnologiyasi bilan. Energiya tejaydi va sokin ishlaydi.",
        features: [
            "12000 BTU",
            "A+++ energiya sinfi",
            "Dual inverter",
            "Wi-Fi boshqaruv",
            "10 yil kompressor kafolati"
        ]
    },
    {
        id: 10,
        name: "Elektr Plita Ariston",
        category: "oshxona",
        price: 2800000,
        rating: 4.5,
        reviews: 189,
        image: "./Assets/plita.png",
        description: "4 konforkali elektr plita zamonaviy dizayn bilan. Oshxonangizni yanada chiroyli qiladi.",
        features: [
            "4 ta konforka",
            "Shisha yuzasi",
            "Qizish indikatori",
            "Quvvat nazorati",
            "Oson tozalash"
        ]
    },
    {
        id: 11,
        name: "Kir Yuvish Mashinasi Samsung",
        category: "tozalash",
        price: 3500000,
        rating: 5,
        reviews: 312,
        image: "./Assets/kir-yuvish.png",
        description: "7kg sig'imli kir yuvish mashinasi ko'plab dasturlar bilan. Kiyimlaringizni ehtiyotkorlik bilan yuvadi.",
        features: [
            "7kg sig'im",
            "1400 RPM siqish",
            "14 ta dastur",
            "Energiya tejamkor",
            "Sokin ishlash"
        ]
    },
    {
        id: 12,
        name: "Robot Changyutgich Xiaomi",
        category: "smart-home",
        price: 2100000,
        rating: 4.5,
        reviews: 267,
        image: "./Assets/robot-changyutgich.png",
        badge: "Yangi",
        badgeClass: "new-badge",
        description: "Aqlli robot changyutgich avtomatik tozalash uchun. Uyingizni o'zi tozalaydi.",
        features: [
            "LIDAR navigatsiya",
            "2 soat ish vaqti",
            "Telefon boshqaruvi",
            "Virtual devorlar",
            "Avtomatik quvvatlash"
        ]
    }
];

// Get cart from localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

// Get favorites from localStorage
function getFavorites() {
    return JSON.parse(localStorage.getItem('favorites') || '[]');
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Save favorites to localStorage
function saveFavorites(favorites) {
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavCount();
}

// Update cart count
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countElements = document.querySelectorAll('#cartCount');
    countElements.forEach(el => el.textContent = count);
}

// Update favorites count
function updateFavCount() {
    const favorites = getFavorites();
    const countElements = document.querySelectorAll('#favCount');
    countElements.forEach(el => el.textContent = favorites.length);
}

// Initialize counts on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateFavCount();
});