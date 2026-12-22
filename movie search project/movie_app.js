function searchMovies() {
  var name = document.getElementById("movie-input").value.trim();
  var status = document.getElementById("status");
  var grid = document.getElementById("movies-grid");

  if (name == "") {
    status.innerText = "Please enter a name";
    return;
  }

  status.innerText = "Loading...";
  grid.innerHTML = "";

  var url = "https://api.tvmaze.com/search/shows?q=" + encodeURIComponent(name);

  fetch(url)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      if (data.length == 0) {
        status.innerText = "No results found";
        return;
      }

      status.innerText = "";

      for (var i = 0; i < data.length; i++) {
        var show = data[i].show;
        var title = show.name;
        var year = show.premiered ? show.premiered.slice(0, 4) : "N/A";
        var rating = show.rating && show.rating.average ? show.rating.average : "N/A";
        var poster = show.image ? show.image.medium : "https://via.placeholder.com/190x260?text=No+Image";

        grid.innerHTML +=
          "<div class='card'>" +
          "<img src='" + poster + "' alt='" + title + "'>" +
          "<h3>" + title + "</h3>" +
          "<p>Year: " + year + "</p>" +
          "<p>Rating: " + rating + "</p>" +
          "</div>";
      }
    })
    .catch(function (err) {
      status.innerText = "Error: " + err.message;
    });
}