const messageElement = document.getElementById("message");
const messageText = "Ana, eu te admiro muito, gosto do seu jeito, da sua força e de como você ilumina tudo à sua volta mesmo que as vezes vc fica irritada comigo do nada rsrsrs. Quero que saiba que você é muito especial para mim e que eu estou aqui para o que você precisar. Obrigado por ser essa pessoa incrível na minha vida, e começa a me xingar❤️ ";

messageElement.textContent = messageText;

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

setInterval(createHeart, 400);
