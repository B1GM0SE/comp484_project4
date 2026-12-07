// CSUN campus center. The map stays fixed so the quiz uses the same view.
const campusCenter = { lat: 34.2396, lng: -118.5283 };

// Matadome [RE140]—F5 is my required location.
//Stores the five CSUN locations for the quiz.
//Each location includes a center point and boundary.
const locations = [
  {
    name: "Matadome [RE140]—F5",
    center: { lat: 34.241837, lng: -118.526264 },
    bounds: {
      north: 34.242232,
      south: 34.241925,
      east: -118.525617,
      west: -118.526171
    }
  },
  {
    name: "Jacaranda Hall—E5",
    center: { lat: 34.241607, lng: -118.528512 },
    bounds: {
      north: 34.242148,
      south: 34.241013,
      east: -118.527825,
      west: -118.529537
    }
  },
  {
    name: "University Library—D4",
    center: { lat: 34.240117, lng: -118.529327 },
    bounds: {
      north: 34.240383,
      south: 34.239522,
      east: -118.528608,
      west: -118.530035
    }
  },
  {
    name: "Bayramian Hall—C4",
    center: { lat: 34.240520, lng: -118.530906 },
    bounds: {
      north: 34.240689,
      south: 34.239846,
      east: -118.530184,
      west: -118.531442
    }
  },
  {
    name: "Live Oak Hall—E3",
    center: { lat: 34.238371, lng: -118.528227 },
    bounds: {
      north: 34.238427,
      south: 34.238161,
      east: -118.527670,
      west: -118.528784
    }
  }
];

let map;
let currentQuestion = 0;
let correctAnswers = 0;
let answerSubmitted = false;
let targetRectangle;

function initMap() {
  // create the map inside the HTML element with the ID "map".
  map = new google.maps.Map(document.getElementById("map"), {
    //sets the starting point as the CSUN campus center.
    center: campusCenter,
    //starting zoome so campus is visible
    zoom: 16.5,
    //hybrid combines satellite imagery with map layout
    mapTypeId: "hybrid",
    // prevent the user from moving or zooming the map.
    gestureHandling: "none",
    draggable: false,
    scrollwheel: false,
    disableDoubleClickZoom: true,
    //hides the map controls.
    zoomControl: false,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: false,
    //removes the labels and icons so its easier to see the buildings.
    styles: [
    {
      elementType: "labels.text",
      stylers: [{ visibility: "off" }]
    },
    {
      elementType: "labels.icon",
      stylers: [{ visibility: "off" }]
    }
  ]
  });
  // Add a double-click event listener to the map to check the answer when the user clicks on the map.
  map.addListener("dblclick", (event) => checkAnswer(event.latLng));
  //connect the restart button to the restartQuiz function.
  document.getElementById("restart-button").addEventListener("click", restartQuiz);
  //display the first location question.
  showQuestion();
}

function showQuestion() {
  answerSubmitted = false;
  const location = locations[currentQuestion];
  document.getElementById("location-name").textContent = location.name;
  document.getElementById("progress").textContent =
    `Question ${currentQuestion + 1} of ${locations.length}`;
  document.getElementById("feedback").textContent = "";

  if (targetRectangle) {
    targetRectangle.setMap(null);
    targetRectangle = null;
  }
}
//Compares the clicked location to the target location and provides feedback to the user.
function checkAnswer(clickedLocation) {
  if (answerSubmitted) return;
  answerSubmitted = true;

  const target = locations[currentQuestion];
  const correct = clickedLocation.lat() <= target.bounds.north &&
    clickedLocation.lat() >= target.bounds.south &&
    clickedLocation.lng() <= target.bounds.east &&
    clickedLocation.lng() >= target.bounds.west;

  if (correct) {
    correctAnswers++;
    setFeedback("Correct!", "correct");
  } else {
    setFeedback("Sorry, that is the wrong location.", "incorrect");
  }

  drawTarget(correct);
  setTimeout(nextQuestion, 1400);
}
//Draws a rectangle around the target location to show the user where the correct location is.
//Green if user was correct, red if incorrect.
function drawTarget(correct) {
  const target = locations[currentQuestion];
  targetRectangle = new google.maps.Rectangle({
    bounds: target.bounds,
    map,
    strokeColor: correct ? "#16803c" : "#d71920",
    strokeOpacity: 0.95,
    strokeWeight: 3,
    fillColor: correct ? "#35a853" : "#ea4335",
    fillOpacity: 0.35
  });
}

function setFeedback(message, className) {
  const feedback = document.getElementById("feedback");
  feedback.textContent = message;
  feedback.className = className;
}
//moves to the next location or shows final score after all 5 questions are answered.
function nextQuestion() {
  currentQuestion++;
  if (currentQuestion === locations.length) {
    document.getElementById("location-name").textContent = "Quiz Complete";
    document.getElementById("feedback").textContent =
      `You got ${correctAnswers} of ${locations.length} correct.`;
    document.getElementById("progress").textContent = "Final score";
    document.getElementById("restart-button").hidden = false;
    return;
  }
  showQuestion();
}

function restartQuiz() {
  currentQuestion = 0;
  correctAnswers = 0;
  document.getElementById("restart-button").hidden = true;
  showQuestion();
}

