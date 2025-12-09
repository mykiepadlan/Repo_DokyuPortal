// SCRIPT - BARANGAY MALASIN LANDING PAGE

let requests = [];
let sidebarCollapsed = false;

// Navigation Functions
function showPage(page) {
  // Update active nav item
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("active");
  });
  event.currentTarget.classList.add("active");
}

// Document Request Functions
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

// --- MODIFIED: Opens the custom logout modal ---
function logout() {
  document.getElementById("confirmLogoutModal").classList.add("active");
}

// --- NEW: Function to close the logout modal ---
function closeConfirmLogoutModal() {
  document.getElementById("confirmLogoutModal").classList.remove("active");
}

// --- NEW: Function to perform the actual logout ---
function executeLogout() {
  closeConfirmLogoutModal();
  // Using the custom toast for feedback
  showToast("Logging out...", "info");

  // In a real application, you'd add the redirect here
  // setTimeout(() => {
  //   window.location.href = 'login.html';
  // }, 1000);
}

// Sidebar toggle functionality
function toggleSidebar() {
  const sidebar = document.querySelector(".sidebar");
  const mainContent = document.querySelector(".main-content");
  const toggleText = document.querySelector(".toggle-text");

  sidebarCollapsed = !sidebarCollapsed;

  if (sidebarCollapsed) {
    sidebar.classList.add("collapsed");
    mainContent.classList.add("sidebar-collapsed");
    if (toggleText) {
      toggleText.textContent = "Expand Sidebar";
    }
  } else {
    sidebar.classList.remove("collapsed");
    mainContent.classList.remove("sidebar-collapsed");
    if (toggleText) {
      toggleText.textContent = "Collapse Sidebar";
    }
  }
}

// Notification Functions
function toggleNotifications() {
  const dropdown = document.getElementById("notification-dropdown");
  dropdown.classList.toggle("active");
}

// Profile Menu Function (removed dropdown functionality)
function toggleProfileMenu() {
  // Redirect directly to settings page instead of showing dropdown
  showPage("settings");
}

function markAllRead() {
  const notificationItems = document.querySelectorAll(".notification-item");
  notificationItems.forEach((item) => {
    item.classList.remove("unread");
  });

  // Update badge
  const badge = document.getElementById("notification-badge");
  if (badge) {
    badge.textContent = "0";
    badge.style.background = "#6c757d";
  }

  // Show success message
  showToast("All notifications marked as read!", "success");
}

// Scroll to About Section
function scrollToAbout() {
  const aboutSection = document.getElementById("about-section");
  if (aboutSection) {
    aboutSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// Emergency Information Functions
const emergencyData = {
  barangay: {
    title: "Barangay Office",
    contacts: [
      { label: "Barangay Hall (Landline)", value: "(02) 8456-7821" },
      { label: "Barangay Hotline (24/7)", value: "0999-431-2285" },
      { label: "Barangay Email", value: "barangay.malasin@gmail.com" },
      { label: "Barangay Tanod", value: "8355-8341 | 8405-1247" },
      { label: "Barangay Secretary", value: "0917-842-5561" },
      { label: "CCTV Monitoring Unit", value: "(02) 8895-3304" },
    ],
  },
  health: {
    title: "Health Services",
    contacts: [
      { label: "Barangay Health Center (BHC)", value: "(02) 8702-5541" },
      { label: "Barangay Midwife", value: "0917-021-8821" },
      { label: "Barangay Nurse", value: "0920-773-1194" },
      { label: "Malasin Hospital", value: "888-6316" },
    ],
  },
  disaster: {
    title: "Disaster & Response",
    contacts: [
      {
        label: "Barangay Disaster Risk Reduction Team (BDRRM)",
        value: "0961-882-7712",
      },
      { label: "Evacuation Center Coordinator", value: "0915-004-7718" },
    ],
  },
  national: {
    title: "National Emergency Hotline",
    contacts: [
      {
        category: "PNP PATROL",
        items: [
          { label: "Hotline", value: "117" },
          { label: "Text Hotline", value: "0917-8475757" },
        ],
      },
      {
        category: "NDRRMC",
        items: [
          { label: "Trunklines", value: "89115061 to 65" },
          {
            label: "Operations Center",
            value: "8911-1406 | 8912-2665 | 8912-5668 | 8911-1873",
          },
        ],
      },
      {
        category: "MMDA",
        items: [
          { label: "Hotline", value: "136" },
          { label: "Trunkline", value: "8898-4200" },
          { label: "Flood Control", value: "8882-0925" },
          { label: "Rescue", value: "337" },
          { label: "Metrobase", value: "255" },
          { label: "Road Safety", value: "319" },
          { label: "Public Safety", value: "374" },
          { label: "Road Emergency", value: "320" },
        ],
      },
      {
        category: "RED CROSS",
        items: [
          { label: "Hotline", value: "143" },
          { label: "Disaster Management Office", value: "8790-2300" },
          { label: "Staff", value: "134" },
          { label: "Manager", value: "132" },
          { label: "Radio Room", value: "133" },
        ],
      },
      {
        category: "DSWD",
        items: [
          { label: "Text Hotline", value: "0918-9122813" },
          { label: "Trunkline", value: "8931-8101" },
          { label: "Disaster Response Unit", value: "8856-3665 | 8852-8081" },
        ],
      },
      {
        category: "PAGASA",
        items: [
          { label: "General Inquiries Public Info Unit", value: "8927-9308" },
          {
            label: "Weather Updates/Forecasting Section",
            value: "8927-2877 | 8927-1335",
          },
          {
            label: "Aeronautical Meteorology Service Section",
            value: "8832-3023",
          },
        ],
      },
    ],
  },
};

function showEmergencyInfo(type) {
  const modal = document.getElementById("emergencyModal");
  const title = document.getElementById("emergencyTitle");
  const details = document.getElementById("emergencyDetails");

  const data = emergencyData[type];

  if (!data) return;

  title.textContent = data.title;

  let content = "";

  // FIXED: Check for categorized structure FIRST (for national)
  if (data.contacts && data.contacts.length > 0 && data.contacts[0].category) {
    content = data.contacts
      .map(
        (category) => `
      <div class="emergency-contact">
        <h3>${category.category}</h3>
        <div class="contact-list">
          ${category.items
            .map(
              (item) => `
            <div class="contact-list-item">
              <strong>${item.label}:</strong>
              <span>${item.value}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");
  } else if (data.contacts) {
    // Then check for simple contact structure (for barangay, health, disaster)
    content = `
      <div class="emergency-contact">
        <div class="contact-list">
          ${data.contacts
            .map(
              (contact) => `
            <div class="contact-list-item">
              <strong>${contact.label}:</strong>
              <span>${contact.value}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  details.innerHTML = content;
  modal.classList.add("active");

  // Animation effect
  setTimeout(() => {
    modal.style.opacity = "1";
  }, 10);
}

function closeEmergencyModal() {
  const modal = document.getElementById("emergencyModal");
  modal.classList.remove("active");
}

// Utility Functions
function showToast(message, type = "info") {
  // toast element
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-message">${message}</span>
      <button class="toast-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
    </div>
  `;

  // Add styles if not already present
  if (!document.querySelector("#toast-styles")) {
    const styles = document.createElement("style");
    styles.id = "toast-styles";
    styles.textContent = `
      .toast {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        min-width: 300px;
      }
      
      .toast-success {
        border-left: 4px solid #28a745;
      }
      
      .toast-error {
        border-left: 4px solid #dc3545;
      }
      
      .toast-info {
        border-left: 4px solid #17a2b8;
      }
      
      .toast-content {
        padding: 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      
      .toast-message {
        color: #333;
        font-size: 14px;
      }
      
      .toast-close {
        background: none;
        border: none;
        font-size: 18px;
        color: #999;
        cursor: pointer;
        padding: 0;
        margin-left: 12px;
      }
      
      .toast-close:hover {
        color: #333;
      }
    `;
    document.head.appendChild(styles);
  }

  // Add to document
  document.body.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.style.transform = "translateX(0)";
  }, 100);

  // Auto remove after 5 seconds
  setTimeout(() => {
    toast.style.transform = "translateX(400px)";
    setTimeout(() => {
      if (toast.parentElement) {
        toast.remove();
      }
    }, 300);
  }, 5000);
}

// Parallax Effect
function initParallaxEffect() {
  const bannerBackground = document.querySelector(".banner-background");

  if (bannerBackground) {
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      bannerBackground.style.transform = `translateY(${rate}px)`;
    });
  }
}

// Scroll Animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-on-scroll");
      }
    });
  }, observerOptions);

  // Observe elements
  document
    .querySelectorAll(
      ".announcement-card, .emergency-service, .about-content, .events-section"
    )
    .forEach((el) => {
      observer.observe(el);
    });
}

// Mobile Menu Functions
function initMobileMenu() {
  // Add mobile menu toggle if screen is small
  if (window.innerWidth <= 1024) {
    const header = document.querySelector(".header");
    if (header && !document.querySelector(".mobile-menu-toggle")) {
      const menuButton = document.createElement("button");
      menuButton.className = "mobile-menu-toggle";
      menuButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
          <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/>
        </svg>
      `;
      menuButton.style.cssText = `
        background: none;
        border: none;
        color: #125231;
        font-size: 20px;
        cursor: pointer;
        padding: 8px;
        margin-right: 10px;
      `;
      menuButton.onclick = toggleMobileSidebar;

      const h1 = header.querySelector("h1");
      h1.parentNode.insertBefore(menuButton, h1);
    }
  }
}

function toggleMobileSidebar() {
  const sidebar = document.querySelector(".sidebar");
  sidebar.classList.toggle("mobile-open");
}

// Click outside to close notification dropdown
function initClickOutsideHandlers() {
  document.addEventListener("click", (e) => {
    const notificationDropdown = document.getElementById(
      "notification-dropdown"
    );
    const notificationElement = document.querySelector(".notification-bell");

    // Close notification dropdown if clicking outside
    if (
      notificationDropdown &&
      notificationDropdown.classList.contains("active")
    ) {
      if (
        !notificationElement.contains(e.target) &&
        !notificationDropdown.contains(e.target)
      ) {
        notificationDropdown.classList.remove("active");
      }
    }
  });
}

// --- MODIFIED: Click outside to close ALL modals ---
window.onclick = function (event) {
  const modal = document.getElementById("requestModal");
  const emergencyModal = document.getElementById("emergencyModal");
  const logoutModal = document.getElementById("confirmLogoutModal"); // NEW

  if (event.target === modal) {
    closeModal();
  }

  if (event.target === emergencyModal) {
    closeEmergencyModal();
  }

  if (event.target === logoutModal) {
    // NEW
    closeConfirmLogoutModal();
  }
};

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize parallax effect
  initParallaxEffect();

  // Initialize scroll animations
  initScrollAnimations();

  // Initialize mobile menu
  initMobileMenu();

  // Initialize click outside handlers
  initClickOutsideHandlers();

  // Handle window resize
  window.addEventListener("resize", () => {
    initMobileMenu();

    // Close mobile sidebar on larger screens
    if (window.innerWidth > 1024) {
      const sidebar = document.querySelector(".sidebar");
      sidebar.classList.remove("mobile-open");
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Initialize notification badge
  const badge = document.getElementById("notification-badge");
  if (badge) {
    // You can add logic here to fetch actual notification count
    // For now, we'll keep the static count
  }

  console.log("Barangay Malasin DokyuPortal initialized successfully!");
});

// --- UPDATED: Export functions for global access ---
window.showEmergencyInfo = showEmergencyInfo;
window.closeEmergencyModal = closeEmergencyModal;
window.toggleNotifications = toggleNotifications;
window.markAllRead = markAllRead;
window.scrollToAbout = scrollToAbout;
window.logout = logout;
window.closeConfirmLogoutModal = closeConfirmLogoutModal; // NEW
window.executeLogout = executeLogout; // NEW
