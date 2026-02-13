const btnYes = document.getElementById('btn1');
const btnNo = document.getElementById('btn2');
const title = document.getElementById('title1');
const gif = document.getElementById('gif');

// Your Telegram Bot Credentials
const TELEGRAM_BOT_TOKEN = '7698861947:AAHD_0sTzjMlHpW3sFPDEHUMv8-srBmR2k8';
const TELEGRAM_CHAT_ID = '7906406053';

// Function to send the alert to your Telegram
function sendTelegramNotification(message) {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage?chat_id=${TELEGRAM_CHAT_ID}&text=${encodeURIComponent(message)}`;
    
    fetch(url)
        .then(response => console.log("Notification Sent"))
        .catch(error => console.error("Error sending message:", error));
}

let noClickState = 0;

// Logic for the NO button
btnNo.addEventListener('click', () => {
    if (noClickState === 0) {
        // First attempt to say no
        title.innerText = "Are you really sure?  Maybe change your mind?";
        btnNo.innerText = "I'm sure";
        // Grow the Yes button to make it more obvious
        btnYes.style.transform = "scale(1)";
        noClickState = 1;
    } else {
        // Second attempt (the final "No")
        sendTelegramNotification("Becca said  no... 💔");
        title.innerText = "Oh... okay. I value your feelings. 😔";
        gif.src = "sad.gif"; 
        btnNo.style.display = 'none';
        btnYes.style.display = 'none';
    }
});

// Logic for the YES button
btnYes.addEventListener('click', () => {
    // 1. Send Telegram Notification
    sendTelegramNotification("YES! Becca accepted! ❤️🎉");

    // 2. Change UI
    title.innerText = "CONGRATULATIONS! ❤️ I would make it a special day for us.";
    title.style.color = "#d81b60";
    
    // Optional: Change to a happy GIF if you have a URL or change the src
    gif.src = "happy3.gif"; 

    btnNo.style.display = 'none';
    btnYes.style.display = 'none';

    // 3. Trigger Confetti
    const duration = 50 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 100, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
});