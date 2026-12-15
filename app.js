// Service status filtering
const filter = document.getElementById("status-filter");
const cards = document.querySelectorAll(".service-card");
const emptyMessage = document.getElementById("empty-message");

filter.addEventListener("change", function () {
  let visibleCount = 0;

  cards.forEach(function (card) {
    const show =
      filter.value === "all" ||
      card.dataset.status === filter.value;

    card.hidden = !show;

    if (show) {
      visibleCount++;
    }
  });

  emptyMessage.hidden = visibleCount !== 0;
});

// Incident form validation
const form = document.getElementById("incident-form");
const service = document.getElementById("service");
const summary = document.getElementById("summary");
const message = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const selectedService = service.value;
  const incidentSummary = summary.value.trim();

  if (!selectedService && !incidentSummary) {
    message.textContent =
      "Please select a service and enter an incident summary.";
    message.style.color = "red";
    return;
  }

  if (!selectedService) {
    message.textContent = "Please select a service.";
    message.style.color = "red";
    return;
  }

  if (!incidentSummary) {
    message.textContent = "Please enter an incident summary.";
    message.style.color = "red";
    return;
  }

  message.textContent =
    "Demo report accepted for " + selectedService;
  message.style.color = "green";

  form.reset();
});
