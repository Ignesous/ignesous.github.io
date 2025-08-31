const messages = [
    "Welcome",
    "Benvenuto",
    "Bienvenue",
    "Willkommen",
    "Bienvenido",
    "Добро пожаловать",
    "欢迎",
    "ようこそ",
    "환영합니다 ",
    "Bem-vindo",
    "أهلاً وسهلاً",
    "स्वागत है",
    "Hoş geldiniz",
    "Καλωσόρισες",
    "Welkom",
    "Välkommen",
    "Velkommen",
    "Tervetuloa",
    "Witamy",
    "Vítejte",
    "Üdvözöljük",
    "ยินดีต้อนรับ",
    "Chào mừng",
    "Selamat datang",
    "Selamat datang"
    
    
];

let index = 0;

const messageElement = document.getElementById("message");

// To update the text when the animation is complete
messageElement.addEventListener("animationiteration", () => {
    index = (index + 1) % messages.length;
    messageElement.textContent = messages[index];
});

// Sets the first message at the beginning
messageElement.textContent = messages[index];
