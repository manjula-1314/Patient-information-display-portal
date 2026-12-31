
document.getElementById("patientForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const id = document.getElementById("patientId").value;
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const disease = document.getElementById("disease").value;
    const doctor = document.getElementById("doctor").value;
    const date = document.getElementById("date").value;

    const card = document.createElement("div");
    card.className = "patient-card";

    const details = document.createElement("p");
    details.textContent =
        `Name: ${name} | ID: ${id} | Age: ${age} | Gender: ${gender} | Disease: ${disease} | Doctor: ${doctor} | Date: ${date}`;

    card.appendChild(details);
    document.getElementById("patientList").appendChild(card);

    document.getElementById("patientForm").reset();
});
