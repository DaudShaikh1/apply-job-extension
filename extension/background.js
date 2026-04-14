chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({
    url: chrome.runtime.getURL("home.html")
  });
});

chrome.storage.local.set({
  profile: {
    skills: ["Java", "Spring Boot", "AWS", "Microservices"],
    experience: 6
  }
});

chrome.storage.local.set({
  profile: {
    name: "Daud Shaikh",
    email: "ddsdaudshaikh@gmail.com",
    phone: "+91 8421468112",
    linkedin: "https://www.linkedin.com/in/daud-shaikh-026084140/",
    experience: "7 years"
  }
});