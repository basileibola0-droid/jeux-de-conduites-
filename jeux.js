const nombreSecret = 9;
let trouve = 0;
function jouer() {
    if (trouve) return;
    const nombre = parseInt(document.getElementById("inputnombre").value)
    const message = document.getElementById("message");
    if (nombre > nombreSecret) {
        message.textContent = "🥵 trop grand ! try again🥵.";
    } else if (nombre > nombreSecret) {
        message.textContent = "🥵 trop petit ! try again🥵.";
    } else {
        message.textContent = "🎉✨bravo ! nombre secret trouvé ✨🎉"
    }
}