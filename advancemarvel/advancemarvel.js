
const movies = {
    endgame: {
        title: "Avengers: Endgame",
        category: "MAJOR EVENT / 010",
        year: "2019",
        type: "TIME HEIST",
        description:
            "After the devastating events of Infinity War, the remaining Avengers attempt to reverse Thanos's victory and restore those who disappeared.",
        fact:
            "Archive note: the Avengers use time travel to collect the Infinity Stones from earlier moments in the MCU timeline.",
        image: "https://image.tmdb.org/t/p/w780/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
    },
    infinitywar: {
        title: "Avengers: Infinity War",
        category: "MAJOR EVENT / 009",
        year: "2018",
        type: "UNIVERSAL CRISIS",
        description:
            "Thanos searches for the Infinity Stones while heroes across Earth and the cosmos try to stop him.",
        fact:
            "Archive note: the story brings together the Avengers, Guardians of the Galaxy, and other heroes.",
        image: "https://image.tmdb.org/t/p/w780/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg"
    },
    earth: {
        title: "Earth Branch",
        category: "TIMELINE BRANCH / A",
        year: "MULTIPLE YEARS",
        type: "EARTH-BASED STORIES",
        description:
            "This branch represents conflicts and alliances among Earth's heroes, including the stories associated with Civil War, Spider-Man, and Black Panther.",
        fact:
            "Explore this branch for stories about responsibility, identity, technology, and the protection of Earth.",
        image: ""
    },
    cosmic: {
        title: "Cosmic Branch",
        category: "TIMELINE BRANCH / B",
        year: "MULTIPLE YEARS",
        type: "COSMIC ADVENTURES",
        description:
            "Follow adventures beyond Earth, including the Guardians of the Galaxy and Thor: Ragnarok.",
        fact:
            "Archive note: cosmic stories expand the MCU with alien civilizations, interstellar conflicts, and powerful artifacts.",
        image: ""
    },
    mystic: {
        title: "Mystic Branch",
        category: "TIMELINE BRANCH / C",
        year: "MULTIPLE YEARS",
        type: "MYSTIC & QUANTUM",
        description:
            "This branch groups stories involving mystical forces and unusual dimensions, including Doctor Strange and Ant-Man and the Wasp.",
        fact:
            "Archive note: magic and the quantum realm introduce rules that differ from ordinary technology and physics.",
        image: ""
    },
    ultron: {
        title: "Avengers: Age of Ultron",
        category: "EVENT / 005",
        year: "2015",
        type: "ARTIFICIAL INTELLIGENCE",
        description:
            "An attempt to create a protective artificial intelligence leads to Ultron, a threat the Avengers must face together.",
        fact:
            "Archive note: the film introduces major developments for the Avengers and the Mind Stone.",
        image: "https://image.tmdb.org/t/p/w780/4ssDuvEDkSArWEdyBl2X5EHvYKU.jpg"
    },
    avengers: {
        title: "The Avengers",
        category: "EVENT / 004",
        year: "2012",
        type: "TEAM FORMATION",
        description:
            "Earth's mightiest heroes are brought together when Loki's invasion threatens New York.",
        fact:
            "Archive note: this is the first major team-up of Iron Man, Thor, Hulk, Captain America, Black Widow, and Hawkeye.",
        image: "https://image.tmdb.org/t/p/w780/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg"
    },
    ironman: {
        title: "Iron Man",
        category: "ORIGIN / 001",
        year: "2008",
        type: "HERO ORIGIN",
        description:
            "Genius inventor Tony Stark builds an armored suit and begins his transformation into Iron Man.",
        fact:
            "Archive note: the film launched the Marvel Cinematic Universe as a connected film franchise.",
        image: "https://image.tmdb.org/t/p/w780/78lPtwv72eTNqFW9COBYI0dWDJa.jpg"
    },
    thor: {
        title: "Thor",
        category: "ORIGIN / 002",
        year: "2011",
        type: "ASGARDIAN ORIGIN",
        description:
            "Thor is sent to Earth and must learn humility while forces from Asgard threaten the people around him.",
        fact:
            "Archive note: this story introduces Asgard and expands the MCU beyond Earth.",
        image: "https://image.tmdb.org/t/p/w780/prSfAi1xGrhLQNxVSUFh61xQ4Qy.jpg"
    },
    hulk: {
        title: "The Incredible Hulk",
        category: "ORIGIN / 003",
        year: "2008",
        type: "GAMMA INCIDENT",
        description:
            "Bruce Banner searches for a way to control his transformation while trying to escape those who want to use his power.",
        fact:
            "Archive note: Bruce Banner's gamma-powered transformation becomes one of the MCU's early hero stories.",
        image: "https://image.tmdb.org/t/p/w780/gKzYx79y0AQTL4UAk1cBQJ3nvrm.jpg"
    }
};

const nodes = [...document.querySelectorAll(".node")];
const svg = document.querySelector("#connectionLines");
const canvas = document.querySelector(".tree-canvas");

const detailTitle = document.querySelector("#detailTitle");
const detailCategory = document.querySelector("#detailCategory");
const detailDescription = document.querySelector("#detailDescription");
const detailYear = document.querySelector("#detailYear");
const detailType = document.querySelector("#detailType");
const detailFact = document.querySelector("#detailFact");
const movieImage = document.querySelector("#movieImage");
const imagePlaceholder = document.querySelector("#imagePlaceholder");

let selectedKey = null;

function showMovie(key) {
    const movie = movies[key];

    if (!movie) return;

    selectedKey = key;

    nodes.forEach((node) => {
        const isSelected = node.dataset.key === key;
        node.classList.toggle("selected", isSelected);
        node.setAttribute("aria-pressed", String(isSelected));
    });

    detailCategory.textContent = movie.category;
    detailTitle.textContent = movie.title;
    detailDescription.textContent = movie.description;
    detailYear.textContent = movie.year;
    detailType.textContent = movie.type;
    detailFact.textContent = movie.fact;

    if (movie.image) {
        movieImage.src = movie.image;
        movieImage.alt = `${movie.title} poster`;
        movieImage.hidden = false;
        imagePlaceholder.hidden = true;

        movieImage.onerror = () => {
            movieImage.hidden = true;
            imagePlaceholder.hidden = false;
            imagePlaceholder.querySelector("span").textContent = "MCU";
            imagePlaceholder.querySelector("small").textContent =
                "IMAGE UNAVAILABLE";
        };
    } else {
        movieImage.removeAttribute("src");
        movieImage.hidden = true;
        imagePlaceholder.hidden = false;
        imagePlaceholder.querySelector("span").textContent = "MCU";
        imagePlaceholder.querySelector("small").textContent =
            "BRANCH ARCHIVE";
    }

    drawConnections();
}

function makePath(start, end, middleY) {
    const bend = middleY ?? (start.y + end.y) / 2;
    return `M ${start.x} ${start.y} V ${bend} H ${end.x} V ${end.y}`;
}

function drawConnections() {
    if (!canvas || !svg) return;

    const canvasRect = canvas.getBoundingClientRect();

    if (!canvasRect.width || !canvasRect.height) return;

    svg.setAttribute("viewBox", `0 0 ${canvasRect.width} ${canvasRect.height}`);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.replaceChildren();

    const center = (element, edge) => {
        const rect = element.getBoundingClientRect();

        return {
            x: rect.left - canvasRect.left + rect.width / 2,
            y: edge === "top"
                ? rect.top - canvasRect.top
                : rect.bottom - canvasRect.top
        };
    };

    const byId = (id) => document.getElementById(id);

    const relationships = [
        ["Endgamebox", "Infinitybox"],
        ["Infinitybox", "Earthbox"],
        ["Infinitybox", "Cosmicbox"],
        ["Infinitybox", "Mysticbox"],
        ["Earthbox", "AgeofUltron"],
        ["Cosmicbox", "AgeofUltron"],
        ["Mysticbox", "AgeofUltron"],
        ["AgeofUltron", "Avengersbox"],
        ["Avengersbox", "Ironmanbox"],
        ["Avengersbox", "Thorbox"],
        ["Avengersbox", "Hulkbox"]
    ];

    relationships.forEach(([fromId, toId]) => {
        const from = byId(fromId);
        const to = byId(toId);

        if (!from || !to) return;

        const start = center(from, "bottom");
        const end = center(to, "top");

        const pathData = makePath(start, end);

        const path = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        path.setAttribute("d", pathData);
        path.classList.add("connection-line");

        const isHighlighted =
            selectedKey === from.dataset.key ||
            selectedKey === to.dataset.key;

        if (isHighlighted) {
            path.classList.add("active");
        }

        svg.appendChild(path);

        const pulse = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        pulse.setAttribute("d", pathData);
        pulse.classList.add("energy-pulse");
        svg.appendChild(pulse);
    });
}

nodes.forEach((node) => {
    node.addEventListener("click", () => {
        showMovie(node.dataset.key);
    });
});

document.querySelector("#resetView").addEventListener("click", () => {
    selectedKey = null;

    nodes.forEach((node) => {
        node.classList.remove("selected");
        node.setAttribute("aria-pressed", "false");
    });

    detailCategory.textContent = "ARCHIVE RECORD / WAITING";
    detailTitle.textContent = "Unlock a Marvel Secret";
    detailDescription.textContent =
        "Select a node in the story tree to reveal its archive record.";
    detailYear.textContent = "—";
    detailType.textContent = "UNLOCKED BY YOU";
    detailFact.textContent = "Your next discovery is one click away.";

    movieImage.removeAttribute("src");
    movieImage.hidden = true;
    imagePlaceholder.hidden = false;
    imagePlaceholder.querySelector("span").textContent = "MCU";
    imagePlaceholder.querySelector("small").textContent =
        "ARCHIVE IMAGE PENDING";

    drawConnections();
});

if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(drawConnections);
    observer.observe(canvas);
} else {
    window.addEventListener("resize", drawConnections);
}

window.addEventListener("load", drawConnections);
window.addEventListener("resize", drawConnections);

drawConnections();
