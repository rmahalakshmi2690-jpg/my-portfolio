console.log("JavaScript is working!");

const menuBtn = document.querySelector("#menu-btn");

const navLinks = document.querySelector("#nav-links");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("open");

});
const projects = [

    {
        title: "Movie Website",
        description: "A simple movie website with movie details and categories.",
        image: "movie.jpg",
        tags: ["HTML/CSS"],
        link: "#"
    },

    {
        title: "Travel Website",
        description: "A travel website to explore beautiful destinations.",
        image: "travel.jpg",
        tags: ["HTML/CSS"],
        link: "#"
    },

    {
        title: "Food Website",
        description: "A website to explore delicious food and recipes.",
        image: "food.jpg",
        tags: ["JavaScript"],
        link: "#"
    }

];
const container = document.querySelector(
    "#projects-container"
);

function renderProjects(projectList) {
    const container =document.querySelector("#projects-container");

    container.innerHTML = "";

    projectList.forEach(project => {

        container.innerHTML += `
            <div class="project-card">

                <img src="${project.image}"
                     alt="${project.title}">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <p>${project.tags.join(", ")}</p>

                <a href="${project.link}">
                    View Project
                </a>

            </div>
        `;

    });

}
function filterProjects(category) {

    if (category === "All") {

        renderProjects(projects);

    } else {

        const filtered = projects.filter(project =>
            project.tags.includes(category)
        );

        renderProjects(filtered);

    }

}

renderProjects(projects);