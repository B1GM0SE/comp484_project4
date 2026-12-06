// CSUN campus center. The map stays fixed so the quiz uses the same view.
const campusCenter = { lat: 34.2396, lng: -118.5283 };

// Matadome [RE140]—F5 is the required assigned location.
// The other four locations can be changed to the locations you choose.
const locations = [
  {
    name: "Matadome [RE140]—F5",
    center: { lat: 34.2395, lng: -118.5268 },
    bounds: { north: 34.2400, south: 34.2390, east: -118.5262, west: -118.5274 }
  },
  {
    name: "Bayramian Hall [BH]—C4",
    center: { lat: 34.2405, lng: -118.5305 },
    bounds: { north: 34.2410, south: 34.2400, east: -118.5299, west: -118.5311 }
  },
  {
    name: "Jacaranda Hall [JD]—E5",
    center: { lat: 34.2394, lng: -118.5292 },
    bounds: { north: 34.2399, south: 34.2389, east: -118.5286, west: -118.5298 }
  },
  {
    name: "Cypress Hall [CY]—D1",
    center: { lat: 34.2369, lng: -118.5290 },
    bounds: { north: 34.2374, south: 34.2364, east: -118.5284, west: -118.5296 }
  },
  {
    name: "University Student Union [USU]—F4",
    center: { lat: 34.2381, lng: -118.5280 },
    bounds: { north: 34.2386, south: 34.2376, east: -118.5274, west: -118.5286 }
  }
];

let map;
let currentQuestion = 0;
let correctAnswers = 0;
let answerSubmitted = false;
let targetRectangle;

function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: campusCenter,
    zoom: 16,
    mapTypeId: "roadmap",
    gestureHandling: "none",
    draggable: false,
    scrollwheel: false,
    disableDoubleClickZoom: true,
    zoomControl: false,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: false
  });

  map.addListener("dblclick", (event) => checkAnswer(event.latLng));
  document.getElementById("restart-button").addEventListener("click", restartQuiz);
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
