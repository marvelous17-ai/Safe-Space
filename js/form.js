document.getElementById("helpForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const issueType = document.getElementById("issueType").value;
  const message = document.getElementById("message").value;
  const contact = document.getElementById("contact").value;

  // Save data to localStorage (for demo purposes)
  const entry = {
    issue: issueType,
    message: message,
    contactPreference: contact,
    submittedAt: new Date().toISOString(),
  };

  let entries = JSON.parse(localStorage.getItem("safespaceEntries")) || [];
  entries.push(entry);
  localStorage.setItem("safespaceEntries", JSON.stringify(entries));

  // Show success message
  const status = document.getElementById("statusMessage");
  status.style.display = "block";
  status.style.color = "green";

  // Optional: Reset form
  document.getElementById("helpForm").reset();
});
