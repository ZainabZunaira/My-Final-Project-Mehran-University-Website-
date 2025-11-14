// ============================
// Dropdown Toggle Functionality
// ============================

// Select all dropdown buttons
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
  const button = dropdown.querySelector('.dropbtn');
  const menu = dropdown.querySelector('.dropdown-menu');

  // Toggle dropdown on click
  button.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent click from bubbling
    // Close other open dropdowns
    dropdowns.forEach(d => {
      if (d !== dropdown) {
        d.classList.remove('active');
      }
    });
    dropdown.classList.toggle('active');
  });
});

// Close dropdown if clicking outside
document.addEventListener('click', () => {
  dropdowns.forEach(dropdown => {
    dropdown.classList.remove('active');
  });
});

// ============================
// Example: Add any future JS functionality here
// ============================

