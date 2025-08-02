document.getElementById("feedbackForm").addEventListener("submit", function(event) {
  event.preventDefault();

  // Optionally collect the data
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Simulate sending data (you can later replace this with API calls)
  console.log("Feedback Submitted:", { name, email, message });

  // Reset the form
  this.reset();

  // Show thank you message
  document.getElementById("thankYouMessage").classList.remove("hidden");
});
