document.addEventListener('DOMContentLoaded', () => {
  const cityInput = document.getElementById('cityInput');
  const getWeatherBtn = document.getElementById('getWeatherBtn');
  const weatherDisplay = document.getElementById('weatherDisplay');
  const cityNameElem = document.getElementById('cityName');
  const temperatureElem = document.getElementById('temperature');
  const descriptionElem = document.getElementById('description');
  const humidityElem = document.getElementById('humidity');
  const windspeedElem = document.getElementById('windspeed');
  const errorMessageElem = document.getElementById('errorMessage');

  // ใช้ API key จริงแทนที่ 'YOUR_API_KEY'
  const API_KEY = 'YOUR_API_KEY';
  const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

  getWeatherBtn.addEventListener('click', fetchWeatherData);

  cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
      fetchWeatherData();
    }
  });

  async function fetchWeatherData() {
    const city = cityInput.value.trim();
    if (!city) {
      displayError('กรุณาป้อนชื่อเมือง');
      return;
    }

    weatherDisplay.classList.add('hidden');
    errorMessageElem.classList.add('hidden');

    // const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=th`;

    try {
      // const response = await fetch(url);
      // if (!response.ok) {
      //   if (response.status === 404) throw new Error('ไม่พบเมืองนี้');
      //   throw new Error('เกิดข้อผิดพลาดในการดึงข้อมูลสภาพอากาศ');
      // }
      // const data = await response.json();
      // displayWeather(data);

      console.log(`Fetching weather for: ${city}`);
      const mockData = await simulateApiCall(city);
      displayWeather(mockData);
    } catch (error) {
      displayError(error.message);
    }
  }

  function simulateApiCall(city) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const lowerCaseCity = city.toLowerCase();
        if (lowerCaseCity === 'bangkok') {
          resolve({
            name: 'Bangkok',
            main: { temp: 30.5, humidity: 75 },
            weather: [{ description: 'มีเมฆบางส่วน' }],
            wind: { speed: 3.2 },
          });
        } else if (lowerCaseCity === 'london') {
          resolve({
            name: 'London',
            main: { temp: 18.2, humidity: 88 },
            weather: [{ description: 'มีเมฆมาก' }],
            wind: { speed: 5.1 },
          });
        } else if (lowerCaseCity === 'new york') {
          resolve({
            name: 'New York',
            main: { temp: 25.0, humidity: 60 },
            weather: [{ description: 'แดดจัด' }],
            wind: { speed: 2.5 },
          });
        } else {
          reject(new Error('ไม่พบเมืองนี้'));
        }
      }, 1000); // หน่วงเวลาเหมือนเรียก API จริง
    });
  }

  function displayWeather(data) {
    cityNameElem.textContent = data.name;
    temperatureElem.textContent = `${Math.round(data.main.temp)}°C`;
    descriptionElem.textContent = data.weather[0].description;
    humidityElem.textContent = `ความชื้น: ${data.main.humidity}%`;
    windspeedElem.textContent = `ความเร็วลม: ${data.wind.speed} m/s`;
    weatherDisplay.classList.remove('hidden');
  }

  function displayError(message) {
    errorMessageElem.textContent = message;
    errorMessageElem.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
  }
});