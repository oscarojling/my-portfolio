function Project(name, description, image, link, githubLink) {
  this.name = name;
  this.description = description;
  this.image = image;
  this.link = link;
  this.githubLink = githubLink;
}

const projectsGrid = document.querySelector(".projects-grid");

async function loadProjects() {
  const username = "oscarojling";

  const projects = [
    new Project(
      "Australian Zoo",
      "A group project creating a multi-page website for an Australian Zoo. Built with HTML, CSS, and JavaScript featuring dynamic animal displays and full SCRUM workflow.",
      "./images/zoo-project.png",
      "https://assignment3-zoo.vercel.app/",
      "https://github.com/SgnCycles/FG-Assignment3-Zoo"
    ),
    new Project(
      "Pokemon Project",
      "A group project creating a Pokemon information app that fetches data from the PokeAPI. Browse and discover different Pokemon with detailed stats, abilities, and descriptions.",
      "./images/pokemon-project.png",
      "https://pokemon-project-nu.vercel.app/",
      "https://github.com/besethda/Pokemon-Project"
    ),
  ];

  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=20`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch repos!");
    }
    const repos = await response.json();

    repos.forEach((repo) => {
      if (repo.name === "Improved-penalty-game") {
        projects.push(
          new Project(
            "Penalty Game",
            "An interactive penalty shootout game built with JavaScript where you take turns as both the penalty shooter and goalkeeper. Test your reflexes and strategy in this turn-based football game.",
            "./images/penalty-game.png",
            repo.homepage,
            repo.html_url
          )
        );
      }
    });

    showProjects(projects);
  } catch (error) {
    console.error("Error loading projects:", error);
    showProjects(projects);
  }
}

const showProjects = (projects) => {
  projectsGrid.innerHTML = "";

  projects.forEach((project, index) => {
    const projectCard = document.createElement("div");
    projectCard.classList.add("project-card");

    projectCard.setAttribute("data-aos", "zoom-in");
    projectCard.setAttribute("data-aos-delay", `${index * 150}`);

    projectCard.innerHTML = `
      <img src="${project.image}" alt="${project.name}" class="project-img">
      <h3>${project.name}</h3>
      <p>${project.description}</p>
      <div class="btn-group">
        <a href="${project.link}" class="btn" target="_blank">Live Demo</a>
        <a href="${project.githubLink}" class="btn" target="_blank">Github</a>
      </div>
    `;
    projectsGrid.appendChild(projectCard);
  });
  AOS.refresh();
};
loadProjects();
