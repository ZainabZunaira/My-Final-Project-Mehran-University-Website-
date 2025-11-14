const form = document.getElementById('admissionForm');
const thankYouMessage = document.getElementById('thankYouMessage');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent page reload

  const name = document.getElementById('fullname').value;
  const program = document.getElementById('program').value;
  const department = document.getElementById('department').value;

  // Build the dynamic thank you message
  thankYouMessage.innerHTML = `
    <h3>Thank You for Applying, ${name}!</h3>
    <p>You have successfully applied for the <strong>${program}</strong> program in the <strong>${department}</strong> department.</p>
    <p>Our admissions team will contact you soon with further details.</p>
  `;

  // Hide the form and show the message
  form.style.display = 'none';
  thankYouMessage.style.display = 'block';
});
