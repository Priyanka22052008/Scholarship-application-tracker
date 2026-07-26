

fetch("data/applications.json")
    .then(response => response.json())
    .then(data => {

        applications = data;

        const table = document.getElementById("applicationTable");
    const searchBox = document.getElementById("searchBox");
    const stageFilter = document.getElementById("stageFilter");

    function displayApplications(data) {
table.innerHTML = "";

if (data.length === 0) {
    table.innerHTML = `
        <tr>
            <td colspan="8">No applications found</td>
        </tr>
    `;
    return;
}

data.forEach(application => {

                        const row = document.createElement("tr");

            row.innerHTML = `
                <td>${application.application_id}</td>
                <td>${application.student_name}</td>
                <td>${application.scholarship}</td>
                <td>${application.current_stage}</td>
     		<td>
    ${application.days_at_stage > 10
        ? "<b>Needs Attention - " + application.days_at_stage + " days</b>"
        : application.days_at_stage + " days"}
</td>
                <td>${application.status}</td>
    <td style="background-color: yellow;">
    <b>${getPrediction(application)}</b>
</td></td>

<td>
    <button onclick="showDetails('${application.application_id}')">
        View Details
    </button>
</td>            `;

            table.appendChild(row);
        });
    }

    function filterApplications() {

        const searchText = searchBox.value.trim().toLowerCase();
        const selectedStage = stageFilter.value;

        const filteredApplications = applications.filter(application => {

            const matchesSearch =
                application.student_name
                    .trim()
                    .toLowerCase()
                    .includes(searchText);

            const matchesStage =
                selectedStage === "All Stages" ||
                application.current_stage === selectedStage;

            return matchesSearch && matchesStage;
        });

        displayApplications(filteredApplications);

    }

    // Show all applications
    displayApplications(applications);
    const stages = ["Submitted", "Verification", "Approval", "Disbursement"];

let stageHTML = `
    <div style="display: flex; gap: 20px; margin: 20px 0;">
`;

stages.forEach(stage => {

    const count = applications.filter(
        app => app.current_stage === stage
    ).length;

    stageHTML += `
        <div style="
            border: 1px solid black;
            padding: 15px;
            width: 150px;
            text-align: center;
        ">
            <h3>${stage}</h3>
            <p>${count} applications</p>
        </div>
    `;
});

stageHTML += `</div>`;

document.getElementById("stageOverview").innerHTML = stageHTML;
const pendingCount = applications.filter(
    app => app.status === "Pending"
).length;

const approvedCount = applications.filter(
    app => app.status === "Approved"
).length;

document.getElementById("statusOverview").innerHTML = `
    <p><b>Pending:</b> ${pendingCount} applications</p>
    <p><b>Approved:</b> ${approvedCount} applications</p>
`;
document.getElementById("totalApplications").textContent =
    applications.length;

document.getElementById("pendingApplications").textContent =
    applications.filter(app => app.status === "Pending").length;

document.getElementById("approvedApplications").textContent =
    applications.filter(app => app.status === "Approved").length;

document.getElementById("needsAttention").textContent =
    applications.filter(
        app => app.ml_prediction === "Needs Attention"
    ).length;

    // Search
    searchBox.addEventListener("input", function() {
        filterApplications();
    });

    // Stage filter
    stageFilter.addEventListener("change", function() {
        filterApplications();
    });
document.getElementById("resetButton").addEventListener("click", function() {
    searchBox.value = "";
    stageFilter.value = "All Stages";
    displayApplications(applications);
});

})
.catch(error => {
    console.error("Error loading data:", error);
});

function getPrediction(application) {

    if (application.days_at_stage > 10) {
        return "Needs Attention";
    }

    if (application.days_at_stage > 5) {
        return "Monitor";
    }

    return "On Track";
}
// View application details
function showDetails(applicationId) {

    const application = applications.find(
        app => app.application_id === applicationId
    );

    if (!application) {
        alert("Application not found");
        return;
    }

    const appliedDate = new Date(application.applied_date);
    const today = new Date("2026-07-25");

    const totalWaitingTime = Math.ceil(
        (today - appliedDate) / (1000 * 60 * 60 * 24)
    );

    let historyText = "No history available";

    if (application.stage_history &&
        application.stage_history.length > 0) {

        historyText = application.stage_history
            .map(item => item.stage + " : " + item.date)
            .join("<br>");
    }

    const details = document.getElementById("details");

    details.innerHTML = `
        <h2>Application Details</h2>
        <p><b>Application ID:</b> ${application.application_id}</p>
        <p><b>Student:</b> ${application.student_name}</p>
        <p><b>Scholarship:</b> ${application.scholarship}</p>
        <p><b>Current Stage:</b> ${application.current_stage}</p>
        <p><b>Days at Current Stage:</b> ${application.days_at_stage}</p>
        <p><b>Status:</b> ${application.status}</p>
        <p><b>Prediction:</b> ${getPrediction(application)}</p>
        <h3>Total Waiting Time: ${totalWaitingTime} days</h3>

        <h3>Stage History</h3>
        <p>${historyText}</p>
    `;
}