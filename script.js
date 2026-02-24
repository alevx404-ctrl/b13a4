const jobsContainer = document.getElementById("jobsContainer");
const totalJobsEl = document.getElementById("totalJobs");
const totalCountEl = document.getElementById("totalCount");
const interviewCountEl = document.getElementById("interviewCount");
const rejectedCountEl = document.getElementById("rejectedCount");
const noJobsMsg = document.getElementById("noJobsMsg");

let currentTab = "all";

// ---------------- RENDER ----------------
function renderJobs() {
    let filteredJobs;

if (currentTab === "all") {
    filteredJobs = jobs.filter(job => job.status !== "deleted");
}
else {
    filteredJobs = jobs.filter(job => job.status === currentTab);
}

    jobsContainer.innerHTML = "";

    if (filteredJobs.length === 0) {
        noJobsMsg.classList.remove("hidden");
    } else {
        noJobsMsg.classList.add("hidden");
    }

    totalJobsEl.textContent = `${filteredJobs.length} out of ${jobs.length} jobs`;

    filteredJobs.forEach(job => {
        const card = document.createElement("div");
        card.className = "bg-white p-4 rounded shadow flex flex-col";

        card.innerHTML = `
            <h3 class="text-lg font-bold mb-2">${job.position}</h3>
            <p class="text-gray-600 mb-1">${job.companyName} - ${job.location}</p>
            <p class="text-sm mb-1">${job.type} | ${job.salary}</p>
            <p class="text-gray-500 mb-2">${job.description}</p>

<div class="mb-3">
    <span class="
        px-3 py-1 text-xs font-semibold rounded-full
        ${
            job.status === "interview"
            ? "bg-green-200 text-green-800"
            : job.status === "rejected"
            ? "bg-red-200 text-red-800"
            : "bg-gray-200 text-gray-700"
        }
    ">
        Status: ${job.status.toUpperCase()}
    </span>
</div>

<div class="flex gap-2 mt-auto">

    <button onclick="setStatus(${job.id}, 'interview')" 
        class="flex-1 px-3 py-2 text-sm font-semibold rounded-lg
        transition duration-200 ease-in-out
        ${
            job.status === "interview"
            ? "bg-green-500 text-white shadow-md hover:bg-green-600"
            : "bg-green-100 text-green-700 hover:bg-green-200"
        }">
        Interview
    </button>

    <button onclick="setStatus(${job.id}, 'rejected')" 
        class="flex-1 px-3 py-2 text-sm font-semibold rounded-lg
        transition duration-200 ease-in-out
        ${
            job.status === "rejected"
            ? "bg-red-500 text-white shadow-md hover:bg-red-600"
            : "bg-red-100 text-red-700 hover:bg-red-200"
        }">
        Rejected
    </button>

    <button onclick="deleteJob(${job.id})"
        class="px-3 py-2 text-sm font-semibold rounded-lg
        bg-gray-800 text-white
        hover:bg-black hover:scale-105
        transition duration-200 ease-in-out">
        Delete
    </button>

</div>
        `;

        jobsContainer.appendChild(card);
    });

    updateCounts();
}

// ---------------- STATUS TOGGLE ----------------
function setStatus(id, status) {
    const job = jobs.find(j => j.id === id);
    job.status = status;
    renderJobs();
}

// ---------------- DELETE ----------------
function deleteJob(id) {
    const index = jobs.findIndex(j => j.id === id);
    jobs.splice(index, 1);
    renderJobs();
}

// ---------------- TAB SWITCH ----------------
function showTab(tabName, element) {

    currentTab = tabName;

    // Reset all tabs
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove(
            "bg-blue-500",
            "text-white",
            "shadow-md",
            "ring-2",
            "ring-blue-500"
        );
        btn.classList.add("bg-gray-200", "text-gray-700");
    });

    // Active tab styling
    element.classList.remove("bg-gray-200", "text-gray-700");
    element.classList.add(
        "bg-blue-500",
        "text-white",
        "shadow-md",
        "ring-2",
        "ring-blue-500"
    );

    renderJobs();
}

// ---------------- COUNT UPDATE ----------------
function updateCounts() {
    const interviewCount = jobs.filter(j => j.status === "interview").length;
    const rejectedCount = jobs.filter(j => j.status === "rejected").length;

    totalCountEl.textContent = jobs.length;
    interviewCountEl.textContent = interviewCount;
    rejectedCountEl.textContent = rejectedCount;
}

// Initial load
renderJobs();