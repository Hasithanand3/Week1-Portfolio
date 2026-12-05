
console.log("Week 2 JavaScript is running!");

// 1. Project data stored in an array of objects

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
        description: "A weather interface displaying weather information.",
        tags: ["JavaScript"],
        link: "https://github.com/Hasithanand3"
    },
    {
        title: "Interactive Web Application",
        description: "A dynamic application using JavaScript DOM events.",
        tags: ["JavaScript"],
        link: "https://github.com/Hasithanand3"
    }
];

// 2. Select HTML elements

const container = document.querySelector("#projectContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

const hamburger = document.querySelector("#hamburger");
const navLinks = document.querySelector("#navLinks");

// 3. Render project cards dynamically

function renderProjects(projectList) {

    container.innerHTML = "";

    projectList.forEach(function(project) {

        const card = `
            <div class="project-card">
                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="tags">
                    ${project.tags.join(" | ")}
                </div>

                <a href="${project.link}" target="_blank">
                    View Project →
                </a>
            </div>
        `;

        container.innerHTML += card;
    });

}

// 4. Display all projects initially

renderProjects(projects);

// 5. Filter projects using array.filter()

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

        // Highlight active filter

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});

// 6. Mobile hamburger menu

hamburger.addEventListener("click", function() {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    hamburger.setAttribute("aria-expanded", isOpen);

});

// 7. Close menu when navigation link is clicked

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");

    });

});
