const bookingForm = document.querySelector("#bookingForm");
const pickupInput = document.querySelector("#pickup");
const dropoffInput = document.querySelector("#dropoff");
const swapButton = document.querySelector("#swapButton");
const toast = document.querySelector("#toast");
const rideCards = [...document.querySelectorAll(".ride-card")];
const routeMap = document.querySelector("#routeMap");
const prototypeNotice = document.querySelector("#prototypeNotice");

let toastTimer;

prototypeNotice.showModal();

function updateRouteMap() {
  const pickup = pickupInput.value.trim();
  const destination = dropoffInput.value.trim();
  const origin = pickup && pickup !== "Current location"
    ? `${pickup}, Taguig City`
    : "Bonifacio Global City, Taguig";
  const destinationValue = destination
    ? `${destination}, Taguig City`
    : "McKinley Hill, Taguig City";

  routeMap.src =
    `https://www.google.com/maps?saddr=${encodeURIComponent(origin)}` +
    `&daddr=${encodeURIComponent(destinationValue)}&output=embed`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

swapButton.addEventListener("click", () => {
  const pickup = pickupInput.value;
  pickupInput.value = dropoffInput.value;
  dropoffInput.value = pickup;
  updateRouteMap();
  showToast("Locations swapped");
});

pickupInput.addEventListener("change", updateRouteMap);
dropoffInput.addEventListener("change", updateRouteMap);

rideCards.forEach((card) => {
  card.addEventListener("click", () => {
    rideCards.forEach((item) => item.classList.remove("selected"));
    card.classList.add("selected");
  });
});

document.querySelectorAll("[data-place]").forEach((button) => {
  button.addEventListener("click", () => {
    dropoffInput.value = button.dataset.place;
    updateRouteMap();
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedRide = document.querySelector(".ride-card.selected");
  const rideName = selectedRide?.dataset.ride ?? "a ride";
  showToast(`Finding ${rideName} route to ${dropoffInput.value}`);
});

document.querySelectorAll(".bottom-nav button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".bottom-nav button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});
