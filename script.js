// Example dataset
const data = [
  { name: "Alice", department: "HR", date: "2026-03-01" },
  { name: "Bob", department: "IT", date: "2026-02-15" },
  { name: "Charlie", department: "Finance", date: "2026-01-20" },
  { name: "David", department: "IT", date: "2026-03-05" },
  { name: "Eva", department: "Marketing", date: "2026-02-28" },
  { name: "Frank", department: "HR", date: "2026-03-02" }
];

const tableBody = document.querySelector("#records tbody");
const sortSelect = document.getElementById("sort");
const deptFilters = document.querySelectorAll(".dept-filter");
const countList = document.getElementById("count-list");

// Render table
function renderTable(records) {
  tableBody.innerHTML = "";
  records.forEach(r => {
    const row = `<tr>
      <td>${r.name}</td>
      <td>${r.department}</td>
      <td>${r.date}</td>
    </tr>`;
    tableBody.innerHTML += row;
  });
}

// Render department counts
function renderCounts(records) {
  const counts = {};
  records.forEach(r => {
    counts[r.department] = (counts[r.department] || 0) + 1;
  });
  countList.innerHTML = "";
  for (const dept in counts) {
    countList.innerHTML += `<div class="count-item">${dept}: ${counts[dept]}</div>`;
  }
}

// Apply filters
function getFilteredData() {
  const selected = Array.from(deptFilters)
    .filter(cb => cb.checked)
    .map(cb => cb.value);
  if (selected.length === 0) return data;
  return data.filter(r => selected.includes(r.department));
}

// Apply sorting
function getSortedData(records) {
  const sortBy = sortSelect.value;
  return [...records].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    } else if (sortBy === "date") {
      return new Date(a.date) - new Date(b.date);
    }
  });
}

// Update dashboard
function updateDashboard() {
  let records = getFilteredData();
  records = getSortedData(records);
  renderTable(records);
  renderCounts(records);
}

// Event listeners
sortSelect.addEventListener("change", updateDashboard);
deptFilters.forEach(cb => cb.addEventListener("change", updateDashboard));

// Initial render
updateDashboard();
