// SCRIPT - LANDING PAGE

let requests = [];

function showPage(page) {
  // Update active nav item
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("active");
  });
  event.currentTarget.classList.add("active");

  // For demo, only home page is fully implemented
  if (page !== "home") {
    alert("This page is under development. Currently showing: " + page);
  }
}

function openRequestModal(docType) {
  document.getElementById("modalTitle").textContent = "Request " + docType;
  document.getElementById("docType").value = docType;
  document.getElementById("requestModal").classList.add("active");
}

function closeModal() {
  document.getElementById("requestModal").classList.remove("active");
  document.getElementById("requestForm").reset();
}

function submitRequest(event) {
  event.preventDefault();

  const docType = document.getElementById("docType").value;
  const requestId =
    docType.substring(0, 2).toUpperCase() +
    "-2025-" +
    String(Math.floor(Math.random() * 1000)).padStart(3, "0");

  const newRequest = {
    id: requestId,
    type: docType,
    date: new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
    status: "Pending",
  };

  requests.unshift(newRequest);
  updateTrackingList();

  closeModal();
  alert("Request submitted successfully! Your request ID is: " + requestId);
}

function updateTrackingList() {
  const trackingList = document.getElementById("tracking-list");

  if (requests.length === 0) {
    trackingList.innerHTML = `
                    <div class="empty-state">
                        <div class="icon">📭</div>
                        <p>No recent requests</p>
                    </div>
                `;
    return;
  }

  trackingList.innerHTML = requests
    .map(
      (req) => `
                <div class="tracking-item">
                    <div class="tracking-info">
                        <h4>${req.type}</h4>
                        <p>Request ID: ${req.id} • Submitted: ${req.date}</p>
                    </div>
                    <span class="status-badge status-pending">${req.status}</span>
                </div>
            `
    )
    .join("");
}

function logout() {
  if (confirm("Are you sure you want to logout?")) {
    alert("Logging out...");
    // In a real application, this would redirect to login page
  }
}

// Close modal when clicking outside
window.onclick = function (event) {
  const modal = document.getElementById("requestModal");
  if (event.target === modal) {
    closeModal();
  }
};
