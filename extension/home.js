const searchInput = document.getElementById("keywords");
const searchBtn = document.getElementById("search");

searchBtn.onclick = searchJobs;

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchJobs();
});

async function searchJobs() {
  const keywords = document.getElementById("keywords").value;
  const location = document.getElementById("location").value;

  const res = await fetch(
    `http://localhost:3000/jobs?q=${keywords}&loc=${location}`
  );

  const jobs = await res.json();

 function getProfile() {
  return new Promise((resolve) => {
    chrome.storage.local.get("profile", (data) => {
      resolve(data.profile);
    });
  });
}
const profile = await getProfile();

  const rankedJobs = rankJobs(jobs, profile);

  renderJobs(rankedJobs);
}

function renderJobs(jobs) {
  const resultsDiv = document.getElementById("results");

  resultsDiv.innerHTML = jobs.map(job => `
  <div class="job">
    <div style="display:flex;align-items:center;gap:10px;">
      <img src="${job.logo}" width="30"/>
      <h3>${job.title}</h3>
    </div>

    <p><b>${job.company}</b> • ${job.location}</p>
    <p>${job.description}</p>

    <p><b>Match Score:</b> ${job.score || 0}</p>

    <button class="apply-btn" data-link="${job.link}">
      View Jobs
    </button>
  </div>
`).join("");

document.querySelectorAll(".apply-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    chrome.tabs.create({ url: btn.dataset.link });
  });
});
}

function scoreJob(job, profile) {
  let score = 0;

  if (!profile || !profile.skills) return 0;

  profile.skills.forEach(skill => {
    if (job.description?.toLowerCase().includes(skill.toLowerCase())) {
      score += 10;
    }
  });

  return score;
}
function rankJobs(jobs, profile) {
  return jobs
    .map(job => ({
      ...job,
      score: scoreJob(job, profile)
    }))
    .sort((a, b) => b.score - a.score);
}
