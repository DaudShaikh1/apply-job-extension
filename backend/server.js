const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/jobs", async (req, res) => {
  try {
    const q = req.query.q;
    const loc = req.query.loc || "";

    // helper to format URL slug
    const slug = (str) => str.toLowerCase().replace(/\s+/g, "-");

    // -------------------------------
    // INDEED (now same as others)
    // -------------------------------
    const indeedJobs = Array.from({ length: 5 }).map((_, i) => ({
      title: `${q} Developer ${i + 1}`,
      company: "Indeed",
      location: loc,
      description: "Click to view full job on Indeed",
      link: `https://www.indeed.com/jobs?q=${encodeURIComponent(q)}&l=${encodeURIComponent(loc)}`,
      source: "Indeed",
      logo: "https://cdn-icons-png.flaticon.com/512/732/732220.png"
    }));

    // -------------------------------
    // LINKEDIN
    // -------------------------------
    const linkedInJobs = Array.from({ length: 5 }).map((_, i) => ({
      title: `${q} Role ${i + 1}`,
      company: "LinkedIn",
      location: loc,
      description: "Click to view jobs on LinkedIn",
      link: `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(q)}&location=${encodeURIComponent(loc)}`,
      source: "LinkedIn",
      logo: "https://cdn-icons-png.flaticon.com/512/174/174857.png"
    }));

    // -------------------------------
    // NAUKRI
    // -------------------------------
    const naukriJobs = Array.from({ length: 5 }).map((_, i) => ({
      title: `${q} Job ${i + 1}`,
      company: "Naukri",
      location: loc,
      description: "Click to view jobs on Naukri",
      link: `https://www.naukri.com/${slug(q)}-jobs-in-${slug(loc)}`,
      source: "Naukri",
      logo: "https://cdn-icons-png.flaticon.com/512/732/732200.png"
    }));

    // -------------------------------
    // COMBINE
    // -------------------------------
    const allJobs = [
      ...indeedJobs,
      ...linkedInJobs,
      ...naukriJobs
    ];

    res.json(allJobs);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching jobs");
  }
});


// app.get("/jobs", async (req, res) => {
//   try {
//     const q = req.query.q;
//     const loc = req.query.loc || "";

//     // -------------------------------
//     // 1️⃣ SCRAPE INDEED
//     // -------------------------------
//     const browser = await puppeteer.launch({
//       headless: false
//     });

//     const page = await browser.newPage();

//     await page.setUserAgent(
//       "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
//     );

//     await page.goto(
//       `https://www.indeed.com/jobs?q=${encodeURIComponent(q)}&l=${encodeURIComponent(loc)}`,
//       { waitUntil: "domcontentloaded" }
//     );

//     await page.waitForSelector("a[data-jk]", { timeout: 10000 });

//     const indeedJobs = await page.evaluate(() => {
//       const jobCards = document.querySelectorAll("a[data-jk]");

//       return Array.from(jobCards).slice(0, 10).map(job => {
//         const title = job.querySelector("span")?.innerText;
//         const link = job.href;

//         const parent = job.closest("div");

//         const company = parent?.querySelector(".companyName")?.innerText;
//         const location = parent?.querySelector(".companyLocation")?.innerText;
//         const description = parent?.querySelector(".job-snippet")?.innerText;

//         return {
//           title,
//           company,
//           location,
//           description,
//           link,
//           source: "Indeed"
//         };
//       });
//     });

//     await browser.close();

//     // -------------------------------
//     // 2️⃣ LINKEDIN (SAFE SEARCH LINK)
//     // -------------------------------
//     const linkedInJob = {
//   title: `${q} Jobs`,
//   company: "LinkedIn",
//   location: loc,
//   description: "View jobs on LinkedIn",
//   link: `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(q)}&location=${encodeURIComponent(loc)}`,
//   source: "LinkedIn",
//   logo: "https://cdn-icons-png.flaticon.com/512/174/174857.png"
// };

// const naukriJob = {
//   title: `${q} Jobs`,
//   company: "Naukri",
//   location: loc,
//   description: "View jobs on Naukri",
//   link: `https://www.naukri.com/${q.replace(/\s+/g, "-")}-jobs-in-${loc.replace(/\s+/g, "-")}`,
//   source: "Naukri",
//   logo: "https://cdn-icons-png.flaticon.com/512/732/732200.png"
// };
//     // -------------------------------
//     // 4️⃣ COMBINE ALL
//     // -------------------------------
//     const allJobs = [
//       linkedInJob,   // show first (high priority)
//       naukriJob,
//       ...indeedJobs  // real listings
//     ];

//     res.json(allJobs);

//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error fetching jobs");
//   }
// });

// app.get("/jobs", async (req, res) => {  // ✅ async here
//   try {
//     const q = req.query.q;

//     const browser = await puppeteer.launch({
//       headless: false
//     });

//     const page = await browser.newPage();

//     await page.setUserAgent(
//       "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
//     );

//     await page.goto(`https://www.indeed.com/jobs?q=${encodeURIComponent(q)}`, {
//       waitUntil: "domcontentloaded"
//     });

//     await page.waitForSelector("a[data-jk]", { timeout: 10000 });

//     const jobs = await page.evaluate(() => {
//       const jobCards = document.querySelectorAll("a[data-jk]");

//       return Array.from(jobCards).slice(0, 10).map(job => {
//         const title = job.querySelector("span")?.innerText;
//         const link = job.href;

//         const parent = job.closest("div");

//         const company = parent?.querySelector(".companyName")?.innerText;
//         const location = parent?.querySelector(".companyLocation")?.innerText;
//         const description = parent?.querySelector(".job-snippet")?.innerText;

//         return { title, company, location, link, description };
//       });
//     });

//     await browser.close();

//     res.json(jobs);

//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error fetching jobs");
//   }
// });

app.listen(3000, () => console.log("Server running on port 3000"));