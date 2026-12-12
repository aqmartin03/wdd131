const activities = [
    {
        name: "Rexburg Rapids",
        description: "A fun water park for swimming, slides, and family activities.",
        image: "images/rexburg-rapids.jpg",
        distance: 1.2,
        rating: 4,
        category: "Recreation"
    },
    {
        name: "Nature Park",
        description: "A peaceful park with walking paths, open spaces, and places to relax.",
        image: "images/nature-park.jpg",
        distance: 1.5,
        rating: 4.5,
        category: "Outdoor"
    },
    {
        name: "FatCats",
        description: "Watch the latest movies and play bowling with friends and classmates.",
        image: "images/fatcats.jpg",
        distance: 2.1,
        rating: 4,
        category: "Entertainment"
    },
    {
        name: "Olive Garden",
        description: "A casual dining chain specializing in Italian-American food, best known for unlimited breadsticks, house salad, and soups in a family-style setting.",
        distance: 0.5,
        rating: 5,
        image: "images/olive-garden.jpg",
        category: "Food"
    },
    {
        name: "David O. McKay Library",
        description: "A quiet place to study, research, use computers, and find academic resources.",
        image: "images/mckay-library.jpg",
        distance: 0.4,
        rating: 5,
        category: "Study"
    },
    {
        name: "BYU-Idaho Tutoring Center",
        description: "Free tutoring and academic support for students in many subjects.",
        image: "images/tutoring-center.jpg",
        distance: 0.5,
        rating: 4.5,
        category: "Study"
    },
    {
        name: "Student Health Center",
        description: "Health resources and services available to BYU-Idaho students.",
        image: "images/health-center.jpg",
        distance: 0.7,
        rating: 4,
        category: "Campus Services"
    },
    {
        name: "BYU-Idaho Counseling-Center",
        description: "Support and counseling resources to help students with personal and academic challenges.",
        image: "images/counseling-center.jpg",
        distance: 0.5,
        rating: 4.5,
        category: "Campus Services"
    },
    {
        name: "BYU-Idaho Financial Aid Office",
        description: "Help with tuition, student accounts, payments, and financial questions.",
        image: "images/financial-aid.jpg",
        distance: 0.4,
        rating: 4,
        category: "Campus Services"
    },
    {
        name: "Walmart Shuttle",
        description: "Transportation options that help students travel around Rexburg and to Walmart.",
        image: "images/walmart-shuttle.jpg",
        distance: 0.2,
        rating: 4,
        category: "Transportation"
    },
    {
        name: "I-Night",
        description: "A welcome to campus celebration to kick off a new semester.",
        image: "images/i-night.jpg",
        distance: 0.3,
        rating: 4,
        category: "Activities"
    },
    {
        name: "Smith Park",
        description: "An outdoor park with open spaces, walking paths, and areas to enjoy nature.",
        image: "images/smith-park.jpg",
        distance: 1.7,
        rating: 4,
        category: "Outdoor"
    },
    {
        name: "The Rock Gym",
        description: "A place for rock climbing, and other fun recreational activities.",
        image: "images/rock-gym.jpg",
        distance: 1.4,
        rating: 4,
        category: "Recreation"
    },
    {
        name: "Heber Hatchets",
        description: "An exciting axe-throwing venue where friends can compete and enjoy a unique recreational experience",
        image: "images/heber-hatchets.jpg",
        distance: 1.4,
        rating: 3,
        category: "Entertainment"
    },
    {
        name: "The Hickory",
        description: "A local restaurant where students can enjoy burgers, fries, and other casual meals.",
        image: "images/hickory.jpg",
        distance: 1.1,
        rating: 4,
        category: "Food"
    }
];

let activitiesDisplay = document.querySelector("#activities-display");
let searchInput = document.querySelector("#search");
let searchButton = document.querySelector("#search-button");

function displayActivities(activityList) {
    activitiesDisplay.innerHTML = "";
    if (activityList.length === 0) {
        activitiesDisplay.innerHTML = "<p>No activities matched your search.</p>";
        return;
    }

    activityList.forEach((activity) => {
        const menu = document.createElement("div");
        menu.classList.add("main-menu");

        menu.innerHTML = `
            <img src="${activity.image}" alt="${activity.name}">
            <div class="main-menu-sub">
                <h2>${activity.name}</h2>
                <p>Distance: ${activity.distance} miles away</p>
                <p>Rating: ${activity.rating} out of 5</p>
                <p>${activity.description}</p>
                <p>Category: ${activity.category}</p>
            </div>
        `;
        activitiesDisplay.appendChild(menu);
    })
}

function searchActivities() {
    const query = searchInput.value.toLowerCase().trim();

    const filteredActivities = activities.filter((activity) => {
        const searchableText = `
            ${activity.name}
            ${activity.category}
        `.toLowerCase();
        return searchableText.includes(query);
    });

    filteredActivities.sort((a, b) => {
        const nameA = a.name.toLowerCase();
        const nameB = b.name.toLowerCase();
        if (nameA < nameB) {
            return -1;
        } else if (nameA > nameB) {
            return 1;
        } else {
            return 0;
        }
    });
    displayActivities(filteredActivities);
}

if (activitiesDisplay && searchInput && searchButton) {
    searchButton.addEventListener("click", searchActivities);

    searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            searchActivities();
        }
    });

    displayActivities(activities);
}


