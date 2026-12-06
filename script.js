
// ==========================================
// WEEK 2 - PROJECT DATA
// ==========================================

console.log("Portfolio JavaScript is running!");

const projects = [
    {
        title: "Personal Portfolio",
        description: "A responsive personal portfolio website.",
        tags: ["HTML/CSS"],
        link: "https://github.com/Hasithanand3/Week1-Portfolio"
    },
    {
        title: "Amazon Clone",
        description: "An e-commerce interface inspired by Amazon.",
        tags: ["HTML/CSS", "JavaScript"],
        link: "https://github.com/Hasithanand3"
    },
    {
        title: "Netflix Clone",
        description: "A movie streaming platform interface.",
        tags: ["HTML/CSS", "JavaScript"],
        link: "https://github.com/Hasithanand3"
    },
    {
        title: "Weather Application",
        description: "A weather application interface.",
        tags: ["JavaScript"],
        link: "https://github.com/Hasithanand3"
    },
    {
        title: "Interactive Web Application",
        description: "A dynamic application using JavaScript.",
        tags: ["JavaScript"],
        link: "https://github.com/Hasithanand3"
    }
];

// Select elements

const container = document.querySelector("#projectContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

// Render projects

function renderProjects(projectList) {

    container.innerHTML = "";

    projectList.forEach(function(project) {

        const card = document.createElement("div");
        card.className = "project-card";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const tags = document.createElement("div");
        tags.className = "tags";
        tags.textContent = project.tags.join(" | ");

        const link = document.createElement("a");
        link.textContent = "View Project →";
        link.href = project.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.append(title, description, tags, link);

        container.appendChild(card);

    });

}

// Initial render

renderProjects(projects);

// Project filtering

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const category = button.dataset.filter;

        let filteredProjects;

        if (category === "All") {

            filteredProjects = projects;

        } else {

            filteredProjects = projects.filter(function(project) {
                return project.tags.includes(category);
            });

        }

        renderProjects(filteredProjects);

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


// ==========================================
// WEEK 2 - HAMBURGER MENU
// ==========================================

const hamburger = document.querySelector("#hamburger");
const navLinks = document.querySelector("#navLinks");

hamburger.addEventListener("click", function() {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    hamburger.setAttribute("aria-expanded", isOpen);

});

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

        hamburger.setAttribute("aria-expanded", "false");

    });

});


// ==========================================
// WEEK 3 - GITHUB API INTEGRATION
// ==========================================

const repoContainer = document.querySelector("#repoContainer");

async function loadRepos() {

    repoContainer.innerHTML =
        '<p class="repo-status">Loading repositories...</p>';

    try {

        // Fetch GitHub API

        const response = await fetch(
            "https://api.github.com/users/Hasithanand3/repos?sort=updated&per_page=100"
        );

        // Check response

        if (!response.ok) {
            throw new Error("Failed to fetch GitHub repositories");
        }

        // Convert response into JSON

        const repos = await response.json();

        // Sort by latest updated

        repos.sort(function(a, b) {
            return new Date(b.updated_at) - new Date(a.updated_at);
        });

        // Display first 10 repositories

        const selectedRepos = repos.slice(0, 10);

        if (selectedRepos.length === 0) {

            repoContainer.innerHTML =
                '<p class="repo-status">No public repositories found.</p>';

            return;

        }

        // Remove loading message

        repoContainer.innerHTML = "";

        // Generate repository cards

        selectedRepos.forEach(function(repo) {

            const card = document.createElement("div");
            card.className = "repo-card";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description yet.";

            const info = document.createElement("div");
            info.className = "repo-info";

            const language = document.createElement("span");
            language.textContent =
                "💻 " + (repo.language || "Not specified");

            const stars = document.createElement("span");
            stars.textContent =
                "⭐ " + repo.stargazers_count;

            info.append(language, stars);

            const link = document.createElement("a");
            link.textContent = "View Repository →";
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.append(title, description, info, link);

            repoContainer.appendChild(card);

        });

    } catch (error) {

        console.error("GitHub API Error:", error);

        repoContainer.innerHTML =
            '<p class="repo-status">Unable to load repositories. Please check your internet connection and try again.</p>';

    }

}

// Load repositories when page opens

loadRepos();


// ==========================================
// WEEK 3 - DARK MODE AND LOCAL STORAGE
// ==========================================

const themeToggle = document.querySelector("#themeToggle");

// Read saved theme

const savedTheme = localStorage.getItem("theme") || "light";

// Apply theme

function applyTheme(theme) {

    document.body.classList.toggle("dark", theme === "dark");

    themeToggle.textContent =
        theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );

}

// Set theme when page loads

applyTheme(savedTheme);

// Toggle theme

themeToggle.addEventListener("click", function() {

    const currentTheme =
        document.body.classList.contains("dark") ? "dark" : "light";

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    // Save preference

    localStorage.setItem("theme", newTheme);

    // Apply selected theme

    applyTheme(newTheme);

});
