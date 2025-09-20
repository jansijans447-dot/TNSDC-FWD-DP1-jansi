
document.getElementById("studentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Fetch values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const dob = document.getElementById("dob").value;
  const course = document.getElementById("course").value.trim();
  const college = document.getElementById("college").value.trim();
  const year = document.getElementById("year").value;
  const skills = document.getElementById("skills").value.trim();

  // Validate basic input
  if (!name || !email || !dob || !course || !college || !year || !skills) {
    alert("Please fill in all fields.");
    return;
  }

  // Display result
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = `
    <h3>Submitted Information:</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Date of Birth:</strong> ${dob}</p>
    <p><strong>Course:</strong> ${course}</p>
    <p><strong>College:</strong> ${college}</p>
    <p><strong>Year:</strong> ${year}</p>
    <p><strong>Skills:</strong> ${skills}</p>
  `;
});
