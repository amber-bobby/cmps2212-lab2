const title = document.getElementById("title");

if (!title) {
    console.error("Title element not found.")
} else {
    console.log("Title:", title);
}

const firstParagraph = document.querySelector(".info");

if (!firstParagraph) {
    console.error("First paragraph with class 'info' not found.");
} else {
    console.log("First Info Paragraph:", firstParagraph);
}

const actionButtons = document.querySelectorAll(".action-btn");

if (actionButtons.length === 0) {
    console.error("No buttons with class 'action-btn' were found.")
} else {
    console.log("Action Buttons List:", actionButtons);
}

