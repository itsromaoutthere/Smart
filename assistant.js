// AI Chat (simple mock)
const chatArea = document.getElementById("chatArea");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const voiceBtn = document.getElementById("voiceBtn");

sendBtn.addEventListener("click", sendMessage);

function sendMessage() {
  const msg = userInput.value.trim();
  if (!msg) return;

  const userDiv = document.createElement("div");
  userDiv.classList.add("user-msg");
  userDiv.textContent = msg;
  chatArea.appendChild(userDiv);

  userInput.value = "";

  setTimeout(() => {
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-msg");
    botDiv.textContent = "🤖 This is a sample AI response (replace with backend API).";
    chatArea.appendChild(botDiv);
    chatArea.scrollTop = chatArea.scrollHeight;
  }, 800);
}

// 🎤 Voice Input
voiceBtn.addEventListener("click", () => {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-IN";
  recognition.start();
  recognition.onresult = (event) => {
    userInput.value = event.results[0][0].transcript;
  };
});

// 🌦️ Weather API
document.getElementById("getWeatherBtn").addEventListener("click", async () => {
  const city = document.getElementById("locationInput").value.trim();
  if (!city) return alert("Enter a city name!");

  const apiKey = "YOUR_OPENWEATHER_API_KEY";
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
  const data = await res.json();

  if (data.cod === 200) {
    document.getElementById("weatherResult").innerHTML = `
      <h3>${data.name}, ${data.sys.country}</h3>
      <p>🌤️ ${data.weather[0].description}</p>
      <p>🌡️ ${data.main.temp}°C | 💧 ${data.main.humidity}% humidity</p>
    `;
  } else {
    document.getElementById("weatherResult").innerHTML = `<p style="color:red;">City not found!</p>`;
  }
});
