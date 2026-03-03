const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const sortPackage = document.getElementById("sortPackage");
const form = document.getElementById("companyForm");
const companyTable = document.getElementById("companyTable");

const totalDisplay = document.getElementById("total");
const selectedDisplay = document.getElementById("selected");
const rejectedDisplay = document.getElementById("rejected");

let companies = JSON.parse(localStorage.getItem("companies")) || [];

renderCompanies();
updateDashboard();

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const company = {
        id: Date.now(),
        name: document.getElementById("companyName").value,
        role: document.getElementById("role").value,
        package: document.getElementById("package").value,
        date: document.getElementById("date").value,
        status: document.getElementById("status").value
    };

    companies.push(company);
    saveToLocalStorage();
    renderCompanies();
    updateDashboard();

    form.reset();
});

function saveToLocalStorage() {
    localStorage.setItem("companies", JSON.stringify(companies));
}

function renderCompanies() {
    companyTable.innerHTML = "";

    let filteredCompanies = [...companies];

    const searchValue = searchInput.value.toLowerCase();
    if (searchValue) {
        filteredCompanies = filteredCompanies.filter(company =>
            company.name.toLowerCase().includes(searchValue)
        );
    }

    if (filterStatus.value !== "All") {
        filteredCompanies = filteredCompanies.filter(company =>
            company.status === filterStatus.value
        );
    }

    if (sortPackage.value === "lowHigh") {
        filteredCompanies.sort((a, b) => a.package - b.package);
    } else if (sortPackage.value === "highLow") {
        filteredCompanies.sort((a, b) => b.package - a.package);
    }

    filteredCompanies.forEach(company => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${company.name}</td>
            <td>${company.role}</td>
            <td>${company.package} LPA</td>
            <td>${company.date}</td>
            <td>
                <select onchange="updateStatus(${company.id}, this.value)">
                    <option value="Applied" ${company.status === "Applied" ? "selected" : ""}>Applied</option>
                    <option value="Interview" ${company.status === "Interview" ? "selected" : ""}>Interview</option>
                    <option value="Selected" ${company.status === "Selected" ? "selected" : ""}>Selected</option>
                    <option value="Rejected" ${company.status === "Rejected" ? "selected" : ""}>Rejected</option>
                </select>
            </td>
            <td>
                <button onclick="deleteCompany(${company.id})">Delete</button>
            </td>
        `;

        companyTable.appendChild(row);
    });
}

function deleteCompany(id) {
    if (confirm("Are you sure you want to delete this company?")) {
        companies = companies.filter(company => company.id !== id);
        saveToLocalStorage();
        renderCompanies();
        updateDashboard();
    }
}

function updateStatus(id, newStatus) {
    const company = companies.find(company => company.id === id);
    company.status = newStatus;
    saveToLocalStorage();
    updateDashboard();
}

function updateDashboard() {
    totalDisplay.textContent = companies.length;

    const selectedCount = companies.filter(c => c.status === "Selected").length;
    const rejectedCount = companies.filter(c => c.status === "Rejected").length;

    selectedDisplay.textContent = selectedCount;
    rejectedDisplay.textContent = rejectedCount;
}

searchInput.addEventListener("input", renderCompanies);
filterStatus.addEventListener("change", renderCompanies);
sortPackage.addEventListener("change", renderCompanies);