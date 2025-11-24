const button = document.getElementById('toggle-button')
const temp = document.getElementById('weather')
const body = document.querySelector('body')

const calculateBackground = (dataTemp) => {
  if (dataTemp <= 15) {
    body.style.backgroundImage = "url(./images/snowy-mountain-peak.jpg)" 
  } else if (dataTemp > 15 && dataTemp <= 24) {
    body.style.backgroundImage = "url(./images/beautiful-view-sidewalk-surrounded-by-tall-trees-grass-covered-fields.jpg)"
  } else if (dataTemp > 24) {
    body.style.backgroundImage = "url(./images/open-desert-field-with-sandy-hills-cloudy-blue-sky.jpg)"
  }
}

if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(function(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    axios.get(`https://weather-proxy.freecodecamp.rocks/api/current?lat=${latitude}&lon=${longitude}`)
      .then(response => {
        const dataTemp = response.data.main.temp
        temp.textContent = dataTemp + '°C'
        calculateBackground(dataTemp)
      })
      .catch(error => {
        console.error('Error al obtener los datos:', error);
      });
  }, function(error) {
    temp.textContent = "No se pudo obtener la ubicación.";
  });
} else {
  temp.textContent = "La geolocalización no es compatible con este navegador.";
}

const celsiusToFahrenheit = (celsius) => {
  const fahrenheit = (celsius * 9/5) + 32
  temp.textContent = fahrenheit.toFixed(2) + '°F'
}

const fahrenheitToCelcius = (fahrenheit) => {
  const celsius = (fahrenheit - 32) * 5 / 9
  temp.textContent = celsius.toFixed(2) + '°C'
}

button.addEventListener('click', () => {
  if (button.textContent === 'Convert to Fahrenheit') {
    celsiusToFahrenheit(temp.textContent.split('°')[0])
    button.textContent = 'Convert to Celsius'
  } else {
    fahrenheitToCelcius(temp.textContent.split('°')[0])
    button.textContent = 'Convert to Fahrenheit'
  }
})