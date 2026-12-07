
console.log("Portfolio JavaScript is running!");

// ==========================================
// WEEK 2 - PROJECT DATA
// ==========================================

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

// ==========================================
// PROJECT RENDERING
// ==========================================

const container = document.querySelector("#projectContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(projectList) {

    container.innerHTML = "";

    if (projectList.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "repo-status";
        emptyMessage.textContent = "No projects found.";
        container.appendChild(emptyMessage);
        return;
    }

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

renderProjects(projects);

// ==========================================
// PROJECT FILTERING
// ==========================================

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const category = button.dataset.filter;

        const filteredProjects =
            category === "All"
                ? projects
                : projects.filter(function(project) {
                    return project.tags.includes(category);
                });

        renderProjects(filteredProjects);

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

    });

});

// ==========================================
// WEEK 2 - HAMBURGER MENU
// ==========================================

const hamburger = document.querySelector("#hamburger");
const navLinks = document.querySelector("#navLinks");

hamburger.addEventListener("click", function() {

    const isOpen = navLinks.classList.toggle("open");

    hamburger.setAttribute("aria-expanded", String(isOpen));

    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");

    });

});

// ==========================================
// WEEK 3 - GITHUB API INTEGRATION
// ==========================================

const repoContainer = document.querySelector("#repoContainer");

async function loadRepos() {

    repoContainer.setAttribute("aria-busy", "true");

    repoContainer.innerHTML = "";

    const loadingMessage = document.createElement("p");
    loadingMessage.className = "repo-status";
    loadingMessage.textContent = "Loading repositories...";

    repoContainer.appendChild(loadingMessage);

    try {

        const response = await fetch(
            "https://api.github.com/users/Hasithanand3/repos?sort=updated&per_page=100"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch GitHub repositories.");
        }

        const repos = await response.json();

        repos.sort(function(a, b) {
            return new Date(b.updated_at) - new Date(a.updated_at);
        });

        const selectedRepos = repos.slice(0, 10);

        repoContainer.innerHTML = "";

        if (selectedRepos.length === 0) {

            const message = document.createElement("p");
            message.className = "repo-status";
            message.textContent = "No public repositories found.";

            repoContainer.appendChild(message);

            return;
        }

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
            stars.textContent = "⭐ " + repo.stargazers_count;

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

        repoContainer.innerHTML = "";

        const errorMessage = document.createElement("p");
        errorMessage.className = "repo-status";
        errorMessage.textContent =
            "Unable to load repositories. Please check your internet connection and try again.";

        repoContainer.appendChild(errorMessage);

    } finally {

        repoContainer.setAttribute("aria-busy", "false");

    }

}

loadRepos();

// ==========================================
// WEEK 3 - DARK MODE AND LOCAL STORAGE
// ==========================================

const themeToggle = document.querySelector("#themeToggle");

const savedTheme = localStorage.getItem("theme") || "light";

function applyTheme(theme) {

    document.body.classList.toggle("dark", theme === "dark");

    themeToggle.textContent =
        theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
    );

}

applyTheme(savedTheme);

themeToggle.addEventListener("click", function() {

    const currentTheme =
        document.body.classList.contains("dark") ? "dark" : "light";

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    localStorage.setItem("theme", newTheme);

    applyTheme(newTheme);

});

// ==========================================
// WEEK 4 - CONTACT FORM VALIDATION
// ==========================================

const contactForm = document.querySelector("#contactForm");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");

const formStatus = document.querySelector("#formStatus");

// Display an individual field error

function showError(input, errorElement, message) {

    errorElement.textContent = message;

    input.classList.add("invalid");

    input.setAttribute("aria-invalid", "true");

}

// Clear an individual field error

function clearError(input, errorElement) {

    errorElement.textContent = "";

    input.classList.remove("invalid");

    input.removeAttribute("aria-invalid");

}

// Validate name

function validateName() {

    const name = nameInput.value.trim();

    if (name === "") {

        showError(
            nameInput,
            nameError,
            "Please enter your name."
        );

        return false;

    }

    if (name.length < 2) {

        showError(
            nameInput,
            nameError,
            "Name must contain at least 2 characters."
        );

        return false;

    }

    clearError(nameInput, nameError);

    return true;

}

// Validate email

function validateEmail() {

    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        showError(
            emailInput,
            emailError,
            "Please enter your email address."
        );

        return false;

    }

    if (!emailPattern.test(email)) {

        showError(
            emailInput,
            emailError,
            "Please enter a valid email address."
        );

        return false;

    }

    clearError(emailInput, emailError);

    return true;

}

// Validate message

function validateMessage() {

    const message = messageInput.value.trim();

    if (message === "") {

        showError(
            messageInput,
            messageError,
            "Please enter your message."
        );

        return false;

    }

    if (message.length < 20) {

        showError(
            messageInput,
            messageError,
            "Message must contain at least 20 characters."
        );

        return false;

    }

    clearError(messageInput, messageError);

    return true;

}

// Validate while typing

nameInput.addEventListener("input", function() {
    validateName();
});

emailInput.addEventListener("input", function() {
    validateEmail();
});

messageInput.addEventListener("input", function() {
    validateMessage();
});

// Form submission

contactForm.addEventListener("submit", function(event) {

    // Prevent browser page reload

    event.preventDefault();

    // Validate every field

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    // Stop if any field is invalid

    if (!isNameValid || !isEmailValid || !isMessageValid) {

        formStatus.textContent =
            "Please correct the errors before submitting.";

        formStatus.className = "form-status error";

        // Focus first invalid field

        if (!isNameValid) {
            nameInput.focus();
        } else if (!isEmailValid) {
            emailInput.focus();
        } else {
            messageInput.focus();
        }

        return;

    }

    // Show success message

    formStatus.textContent =
        "Thank you! Your message has been validated successfully.";

    formStatus.className = "form-status success";

    // Reset form after successful validation

    contactForm.reset();

    // Clear any remaining errors

    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(messageInput, messageError);

});
