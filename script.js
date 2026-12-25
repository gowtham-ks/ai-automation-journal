// Daily journal tab navigation

const dayTabs = document.querySelectorAll(".day-tab");
const dayContents = document.querySelectorAll(".day-content");

dayTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedDay = tab.dataset.day;

    // Remove active state from all tabs
    dayTabs.forEach((item) => {
      item.classList.remove("active");
    });

    // Hide all day contents
    dayContents.forEach((content) => {
      content.classList.remove("active");
    });

    // Activate selected tab
    tab.classList.add("active");

    // Display selected day
    const selectedContent = document.getElementById(selectedDay);

    if (selectedContent) {
      selectedContent.classList.add("active");
    }
  });
});


// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (event) {
    const targetId = this.getAttribute("href");

    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


// Footer year

const footerYear = document.querySelector("footer > span");

if (footerYear) {
  footerYear.textContent = `© ${new Date().getFullYear()} Gowtham KS`;
}
