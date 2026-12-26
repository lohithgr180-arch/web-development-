function getWeather() {
  var city = document.getElementById("city-input").value.trim();
  var status = document.getElementById("status");
  var result = document.getElementById("result");

  if (city == "") {
    status.innerText = "Enter a city name";
    return;
  }

  status.innerText = "Loading...";
  result.innerHTML = "";

  var geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1";

  fetch(geoUrl)
    .then(function (r) { return r.json(); })
    .then(function (g) {
      if (!g.results || g.results.length == 0) {
        status.innerText = "City not found";
        return;
      }

      var lat = g.results[0].latitude;
      var lon = g.results[0].longitude;
      var name = g.results[0].name;
      var weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code";

      return fetch(weatherUrl)
        .then(function (r) { return r.json(); })
        .then(function (w) {
          var code = w.current.weather_code;
          var condition = "Other";

          if (code == 0) { condition = "Clear sky"; }
          else if (code <= 3) { condition = "Cloudy"; }
          else if (code <= 67) { condition = "Rain"; }
          else if (code <= 82) { condition = "Showers"; }

          status.innerText = "";
          result.innerHTML =
            "<h2>" + name + "</h2>" +
            "<p>Temp: " + w.current.temperature_2m + " C</p>" +
            "<p>Condition: " + condition + "</p>" +
            "<p>Humidity: " + w.current.relative_humidity_2m + "%</p>" +
            "<p>Wind: " + w.current.wind_speed_10m + " km/h</p>";
        });
    })
    .catch(function (err) {
      status.innerText = "Error: " + err.message;
    });
}