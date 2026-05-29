const patients = [
    { id: "P-101", name: "Alice Walker", dept: "Cardiology", status: "Stable" },
    { id: "P-102", name: "Bob Martin", dept: "Emergency", status: "Urgent" },
    { id: "P-103", name: "Charlie Day", dept: "Neurology", status: "Stable" }
];

const tableBody = document.getElementById('patientData');

function loadPatients() {
    tableBody.innerHTML = patients.map(p => `
        <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.dept}</td>
            <td><span class="status ${p.status === 'Urgent' ? 'status-urgent' : ''}">${p.status}</span></td>
        </tr>
    `).join('');
}

window.onload = loadPatients;

console.log("Nova Hospital Script Loaded!");
alert("Hello from Javascript!");

// 1. Select all sidebar links
const navLinks = document.querySelectorAll('.sidebar li');
const sections = document.querySelectorAll('.page-section');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Remove 'active' class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        // Add 'active' to the clicked one
        link.classList.add('active');

        // Get the text of the link (e.g., "Patients")
        const target = link.innerText.trim().toLowerCase();

        // Hide all sections
        sections.forEach(s => s.style.display = 'none');

        // Show the correct section
        if (target === "dashboard") {
            document.getElementById('dashboard-section').style.display = 'block';
        } else if (target === "patients") {
            document.getElementById('patients-section').style.display = 'block';
            loadPatients(); // Run the function to fill the table
        }
    });
});