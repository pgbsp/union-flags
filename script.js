const flags = [
{
    id: 1,
    title: "34-Star United States Flag",
    year: "1861-1863",
    designer: "United States Government",
    status: "National Flag",
    image: "flags/01-34-star.jpg",
    description:
        "The 34-star United States flag was the US National flag from the July of 1861 through June of 1863. This flag went into effect when Kansas was admitted to the Union.",
    context:
        "Although Kansas entered the Union as the 34th state in January 1861, the 34th star flag did not go into effect until July 4, 1861. Congress had passed a law stating that any updates to a flag would only take effect on the following July 4th.",
},
{
    id: 2,
    title: "35-Star United States Flag",
    year: "1863-1865",
    designer: "United States Government",
    status: "National Flag",
    image: "flags/02.jpg",
    description: "The 35-star United States flag was the US National Flag from July 1863 through July 1865. This flag went into effect after West Virginia was admitted to the Union.",
    context: "Because of its mountainous terrain, West Virginians, in general, owned few slaves and did not participate in the plantation economy that dominated the South.  After Virginia seceeded from the United States, the northwestern counties eventually seceeded from the State of Virginia. Abraham Lincoln signed their statehood bill on New Year's Eve of 1862, and they formally joined the Union on June 20, 1863.",
},
{
    id: 3,
    title: "35-Star United States Flag",
    year: "1865-1867",
    designer: "United States Government",
    status: "National Flag",
    image: "flags/03.jpg",
    description: "The 36-star United States flag was the US National Flag from July 1865 through July 1867. This flag went into effect after Nevada was admitted to the Union.",
    context: "Although Nevada was admitted to the Union ion October of 1864, the flag was not updated until the following July 4th. Thus, this flag was never flown in a Civil War battle; hostilties ended in April of 1865. It still can be counted as a Civil War flag because the US government did not declare the rebellion fully ended until August of 1866.",
},
{
    id: 4,
    title: "Flag 4",
    year: "",
    designer: "",
    status: "",
    image: "flags/04.jpg",
    description: "",
    context: "",
    interpretation: ""
},
{
    id: 5,
    title: "Flag 5",
    year: "",
    designer: "",
    status: "",
    image: "flags/05.jpg",
    description: "",
    context: "",
    interpretation: ""
},
{
    id: 6,
    title: "Flag 6",
    year: "",
    designer: "",
    status: "",
    image: "flags/06.jpg",
    description: "",
    context: "",
    interpretation: ""
},
{
    id: 7,
    title: "Flag 7",
    year: "",
    designer: "",
    status: "",
    image: "flags/07.jpg",
    description: "",
    context: "",
    interpretation: ""
},
];

let current = 0;

const flagImage = document.getElementById("flagImage");
const imageFallback = document.getElementById("imageFallback");
const flagTitle = document.getElementById("flagTitle");
const flagYear = document.getElementById("flagYear");
const flagDesigner = document.getElementById("flagDesigner");
const flagStatus = document.getElementById("flagStatus");

const flagDescription = document.getElementById("flagDescription");
const historicalContext = document.getElementById("historicalContext");
const interpretation = document.getElementById("interpretation");

const currentIndex = document.getElementById("currentIndex");
const totalFlags = document.getElementById("totalFlags");

const timeline = document.getElementById("timeline");

totalFlags.textContent = flags.length;

function buildTimeline() {
    timeline.innerHTML = "";

    flags.forEach((flag, index) => {
        const marker = document.createElement("button");

        marker.classList.add("timeline-marker");
        marker.textContent = index + 1;

        marker.addEventListener("click", () => {
            current = index;
            loadFlag(current);
        });

        timeline.appendChild(marker);
    });
}

function updateTimeline() {
    document
        .querySelectorAll(".timeline-marker")
        .forEach((marker, index) => {
            marker.classList.toggle(
                "active",
                index === current
            );
        });
}

function loadFlag(index) {
    const flag = flags[index];

    imageFallback.hidden = true;
    flagImage.hidden = false;
    flagImage.src = flag.image;
    flagImage.alt = flag.title;

    flagTitle.textContent = flag.title;
    flagYear.textContent = flag.year;
    flagDesigner.textContent = flag.designer;
    flagStatus.textContent = flag.status;

    flagDescription.textContent = flag.description;
    historicalContext.textContent = flag.context;
    interpretation.textContent = flag.interpretation;

    currentIndex.textContent = index + 1;

    updateTimeline();
}

function nextFlag() {
    current++;

    if (current >= flags.length) {
        current = 0;
    }

    loadFlag(current);
}

function prevFlag() {
    current--;

    if (current < 0) {
        current = flags.length - 1;
    }

    loadFlag(current);
}

/* BUTTONS */

document
    .getElementById("nextBtn")
    .addEventListener("click", nextFlag);

document
    .getElementById("prevBtn")
    .addEventListener("click", prevFlag);

/* KEYBOARD */

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
        nextFlag();
    }

    if (e.key === "ArrowLeft") {
        prevFlag();
    }
});

/* SWIPE + DRAG */

const imagePanel = document.getElementById("imagePanel");

let startX = 0;
let currentX = 0;
let isDragging = false;

const SWIPE_THRESHOLD = 75;

/* TOUCH */

imagePanel.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    currentX = startX;
    isDragging = true;
}, { passive: true });

imagePanel.addEventListener("touchmove", (e) => {
    if (!isDragging) return;

    currentX = e.touches[0].clientX;
}, { passive: true });

imagePanel.addEventListener("touchend", () => {
    if (!isDragging) return;

    const distance = currentX - startX;

    if (distance > SWIPE_THRESHOLD) {
        prevFlag();
    } else if (distance < -SWIPE_THRESHOLD) {
        nextFlag();
    }

    isDragging = false;
});

/* DESKTOP DRAG */

imagePanel.addEventListener("mousedown", (e) => {
    startX = e.clientX;
    currentX = startX;
    isDragging = true;

    imagePanel.classList.add("dragging");
});

window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    currentX = e.clientX;
});

window.addEventListener("mouseup", () => {
    if (!isDragging) return;

    const distance = currentX - startX;

    if (distance > SWIPE_THRESHOLD) {
        prevFlag();
    } else if (distance < -SWIPE_THRESHOLD) {
        nextFlag();
    }

    imagePanel.classList.remove("dragging");

    isDragging = false;
});

/* PREVENT GHOST DRAG */

flagImage.addEventListener("error", () => {
    flagImage.hidden = true;
    imageFallback.hidden = false;
});

flagImage.addEventListener("dragstart", (e) => {
    e.preventDefault();
});

buildTimeline();
loadFlag(current);
