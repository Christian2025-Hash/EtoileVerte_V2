


// Pré-remplir date et heure du jour
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");

const now = new Date();
dateInput.value = now.toISOString().slice(0,10); // YYYY-MM-DD
dateInput.min = dateInput.value;

timeInput.value = now.toTimeString().slice(0,5); // HH:MM




dateInput.min = formattedDate; // empêche les dates passées


// Envoi du formulaire avec EmailJS
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const status = document.getElementById("status");
  status.textContent = "Envoi en cours...";
  status.style.color = "#333";

 emailjs.send("ID_SERVICE", "ID_TEMPLATE", {
  name: document.getElementById("name").value,
  phone: document.getElementById("phone").value,
  email: document.getElementById("email").value,
  pickup: document.getElementById("pickup").value,
  destination: document.getElementById("destination").value,
  date: document.getElementById("date").value,
  time: document.getElementById("time").value,
  message: document.getElementById("message").value
})
  .then(() => {
    status.textContent = "✅ Votre message a été envoyé avec succès !";
    status.style.color = "#28a745";
    document.getElementById("contactForm").reset();

    // remettre la date du jour après reset
    const now = new Date();
    dateInput.value = now.toISOString().slice(0,16);
    dateInput.min = now.toISOString().slice(0,16);
  })
  .catch((error) => {
    console.error("Erreur :", error);
    status.textContent = "❌ Une erreur est survenue. Veuillez réessayer.";
    status.style.color = "red";
  });
});
