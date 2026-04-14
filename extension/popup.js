const searchInput = document.getElementById("keywords");
const searchBtn = document.getElementById("search");

// Click search
searchBtn.onclick = searchJobs;

// ✅ Enter key search
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchJobs();
  }
});

async function searchJobs() {
  const keywords = searchInput.value;

  const res = await fetch(`http://localhost:3000/jobs?q=${keywords}`);
  const jobs = await res.json();

  renderJobs(jobs);
}