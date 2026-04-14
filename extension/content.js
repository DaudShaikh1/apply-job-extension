function getLabelText(input) {
  const label =
    input.labels?.[0]?.innerText ||
    input.placeholder ||
    input.name ||
    input.id ||
    "";

  return label.toLowerCase();
}

function fillInput(input, value) {
  input.focus();
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

function smartFill(profile) {
  const inputs = document.querySelectorAll("input, textarea");

  inputs.forEach(input => {
    const label = getLabelText(input);

    // 🔥 NAME
    if (label.includes("name")) {
      fillInput(input, profile.name);
    }

    // 🔥 EMAIL
    else if (label.includes("email")) {
      fillInput(input, profile.email);
    }

    // 🔥 PHONE
    else if (label.includes("phone") || label.includes("mobile")) {
      fillInput(input, profile.phone);
    }

    // 🔥 LINKEDIN
    else if (label.includes("linkedin")) {
      fillInput(input, profile.linkedin);
    }

    // 🔥 EXPERIENCE
    else if (label.includes("experience")) {
      fillInput(input, profile.experience);
    }
  });
}

// LOAD PROFILE + RUN
chrome.storage.local.get("profile", (data) => {
  if (data.profile) {
    setTimeout(() => smartFill(data.profile), 3000);
  }
});

const observer = new MutationObserver(() => {
  chrome.storage.local.get("profile", (data) => {
    if (data.profile) smartFill(data.profile);
  });
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});


function highlightEmptyFields() {
  const inputs = document.querySelectorAll("input, textarea");

  inputs.forEach(input => {
    if (!input.value) {
      input.style.border = "2px solid red";
    }
  });
}

setTimeout(() => {
  smartFill(profile);
  highlightEmptyFields();
}, 3000);




// function autofill() {
//   const name = document.querySelector("input[name='name']");
//   if (name) name.value = "Daud Shaikh";

//   const email = document.querySelector("input[type='email']");
//   if (email) email.value = "your@email.com";
// }

// // Run after page loads
// setTimeout(autofill, 3000);