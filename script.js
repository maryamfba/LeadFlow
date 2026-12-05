
let leads = [];

const leadForm = document.getElementById("leadForm");
const leadContainer = document.getElementById("leadContainer");

// Add a new lead
leadForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const status = document.getElementById("status").value;

    if (!name || !email) {
        alert("Please fill in all fields.");
        return;
    }

    const lead = {
        id: Date.now(),
        name: name,
        email: email,
        status: status
    };

    leads.push(lead);

    leadForm.reset();
    renderLeads();
});

// Display all leads
function renderLeads() {
    leadContainer.innerHTML = "";

    if (leads.length === 0) {
        leadContainer.textContent = "No leads added yet.";
    }

    leads.forEach(function(lead) {
        const leadItem = document.createElement("div");
        leadItem.className = "lead-item";

        const leadDetails = document.createElement("p");
        leadDetails.textContent =
            `${lead.name} | ${lead.email} | ${lead.status}`;

        leadItem.appendChild(leadDetails);
        leadContainer.appendChild(leadItem);
    });

    updateStatistics();
}

// Update dashboard statistics
function updateStatistics() {
    const total = leads.length;

    const qualified = leads.filter(function(lead) {
        return lead.status === "Qualified";
    }).length;

    const newLeads = leads.filter(function(lead) {
        return lead.status === "New";
    }).length;

    document.getElementById("totalLeads").textContent = total;
    document.getElementById("qualifiedLeads").textContent = qualified;
    document.getElementById("newLeads").textContent = newLeads;
}

// Initialize dashboard
renderLeads();
