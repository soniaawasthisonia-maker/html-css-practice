/* --------------------------------
   MOVIE DATA
-------------------------------- */

const stories = {

    endgame: {
        title: "Avengers: Endgame",
        text: "The remaining Avengers attempt to undo the devastating effects of Thanos' Snap and face him in one final battle."
    },

    infinitywar: {
        title: "Avengers: Infinity War",
        text: "Thanos begins collecting the Infinity Stones while Earth's heroes and the Guardians of the Galaxy attempt to stop him."
    },

    earth: {
        title: "Earth Branch",
        text: "This branch focuses on heroes and events connected to Earth, including Captain America, Spider-Man and Black Panther."
    },

    cosmic: {
        title: "Cosmic Branch",
        text: "This branch explores the cosmic side of the MCU, including the Guardians of the Galaxy and Thor's adventures."
    },

    mystic: {
        title: "Mystic Branch",
        text: "This branch explores magic, strange dimensions and supernatural powers, including Doctor Strange."
    },

    ultron: {
        title: "Avengers: Age of Ultron",
        text: "The Avengers face Ultron, an artificial intelligence created from Tony Stark's attempt to build a global defense system."
    },

    avengers: {
        title: "The Avengers",
        text: "The original Avengers team comes together to stop Loki and his alien army from invading Earth."
    },

    ironman: {
        title: "Iron Man",
        text: "Tony Stark builds his first Iron Man suit after being captured and begins his journey as a superhero."
    },

    thor: {
        title: "Thor",
        text: "Thor is banished to Earth and learns humility before becoming worthy of Mjolnir again."
    },

    hulk: {
        title: "The Incredible Hulk",
        text: "Bruce Banner struggles to control the Hulk while searching for a way to live peacefully."
    }

};


/* --------------------------------
   INFORMATION PANEL
-------------------------------- */

const infoMessage =
    document.getElementById("infoMessage");


/* --------------------------------
   MOVIE CARDS
-------------------------------- */

const movieCards =
    document.querySelectorAll("[data-movie]");


/* --------------------------------
   CARD CLICK EVENTS
-------------------------------- */

movieCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const movieName =
            card.dataset.movie;

        const story =
            stories[movieName];


        infoMessage.innerHTML = `
            <div class="info-content">

                <span class="info-label">
                    MARVEL DATABASE
                </span>

                <h2>${story.title}</h2>

                <p>${story.text}</p>

            </div>
        `;


        infoMessage.classList.remove("active");

        void infoMessage.offsetWidth;

        infoMessage.classList.add("active");


        infoMessage.scrollIntoView({
            behavior: "smooth"
        });

    });

});


/* --------------------------------
   START BUTTON
-------------------------------- */

const startButton =
    document.getElementById("startButton");

startButton.addEventListener("click", function() {

    document.getElementById("story")
        .scrollIntoView({
            behavior: "smooth"
        });

});


/* --------------------------------
   SEARCH
-------------------------------- */

const searchInput =
    document.getElementById("searchInput");


searchInput.addEventListener("input", function() {

    const searchText =
        searchInput.value.toLowerCase();


    movieCards.forEach(function(card) {

        const movieName =
            card.dataset.movie;

        const story =
            stories[movieName];


        const matches =
            story.title.toLowerCase()
                .includes(searchText);


        if (matches) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

});


/* --------------------------------
   FILTERS
-------------------------------- */

const filterButtons =
    document.querySelectorAll(".filter");


filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        const branch =
            button.dataset.branch;


        movieCards.forEach(function(card) {

            if (branch === "all") {

                card.style.display = "";

                return;

            }


            if (
                card.classList.contains(branch)
            ) {

                card.style.display = "";

            } else {

                card.style.display = "none";

            }

        });

    });

});