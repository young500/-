// 🔑 OpenWeatherMap API 키 입력
const apiKey = "611dcb678a7d79b057f7ab60dad38cf7";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather";
const forecastUrl = "https://api.openweathermap.org/data/2.5/forecast";

/* ===============================
   🌤 날씨 불러오기
================================*/
async function getWeather(city) {
  try {
    const url = `${apiUrl}?q=${city}&appid=${apiKey}&units=metric&lang=kr`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("도시를 찾을 수 없습니다!");

    const data = await res.json();
    displayWeather(data);
    getForecast(city);
  } catch (error) {
    alert(error.message);
  }
}

/* ===============================
   📅 3일 예보 불러오기
================================*/
async function getForecast(city) {
  const url = `${forecastUrl}?q=${city}&appid=${apiKey}&units=metric&lang=kr`;
  const res = await fetch(url);
  const data = await res.json();
  displayForecast(data);
}

/* ===============================
   ☀️ 현재 날씨 표시
================================*/
function displayWeather(data) {
  const { name, main, weather, wind } = data;

  document.getElementById("cityName").textContent = name;
  document.getElementById("temp").textContent = `온도: ${main.temp.toFixed(1)}°C`;
  document.getElementById("description").textContent = `상태: ${weather[0].description}`;
  document.getElementById("humidity").textContent = `습도: ${main.humidity}%`;
  document.getElementById("wind").textContent = `풍속: ${wind.speed}m/s`;
  document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  // 배경 변경
  document.body.style.backgroundImage = chooseBackground(weather[0].main);

  // 자동 옷차림 추천
  document.getElementById("outfit").textContent = `👕 ${getOutfitRecommendation(main.temp)}`;
}

/* ===============================
   🧾 3일 예보 표시
================================*/
function displayForecast(data) {
  const forecastDiv = document.getElementById("forecastCards");
  forecastDiv.innerHTML = "";

  const daily = data.list.filter(item => item.dt_txt.includes("12:00:00"));
  daily.slice(0, 3).forEach(day => {
    const card = document.createElement("div");
    card.className = "card";
    const date = new Date(day.dt_txt);
    card.innerHTML = `
      <h4>${date.getMonth() + 1}/${date.getDate()}</h4>
      <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" alt="">
      <p>${day.main.temp.toFixed(1)}°C</p>
      <p>${day.weather[0].description}</p>
    `;
    forecastDiv.appendChild(card);
  });
}

/* ===============================
   🎨 배경 변경
================================*/
function chooseBackground(mainWeather) {
  const backgrounds = {
    Clear: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    Clouds: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63",
    Rain: "https://images.unsplash.com/photo-1527766833261-b09c3163a791",
    Snow: "https://images.unsplash.com/photo-1608889175214-63b302a3a249",
    Thunderstorm: "https://images.unsplash.com/photo-1500674425229-f692875b0ab7",
    Mist: "https://images.unsplash.com/photo-1502082553048-f009c37129b9"
  };
  return `url('${backgrounds[mainWeather] || backgrounds["Clear"]}')`;
}

/* ===============================
   👚 옷차림 추천 로직
================================*/
function getOutfitRecommendation(temp) {
  if (temp >= 28) return "민소매, 반팔, 반바지, 린넨옷";
  if (temp >= 23) return "반팔, 얇은 셔츠, 반바지, 면바지";
  if (temp >= 20) return "긴팔티, 가디건, 면바지";
  if (temp >= 17) return "얇은 니트, 맨투맨, 청바지";
  if (temp >= 12) return "자켓, 가디건, 청바지";
  if (temp >= 9)  return "야상, 점퍼, 니트";
  if (temp >= 5)  return "코트, 히트텍, 기모바지";
  return "패딩, 목도리, 장갑, 두꺼운 옷";
}

/* ===============================
   🔍 검색 버튼 이벤트
================================*/
document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("도시 이름을 입력하세요!");
  getWeather(city);
});
