
document.addEventListener("DOMContentLoaded", function () {

    console.log("CampusFind frontend loaded successfully!");

    // SEARCH FUNCTIONALITY

    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const clearButton = document.getElementById("clearSearch");
    const searchMessage = document.getElementById("searchMessage");

    function searchItems() {

        const searchText = searchInput.value.trim().toLowerCase();
        const cards = document.querySelectorAll(".item-card");

        let visibleCount = 0;

        cards.forEach(function (card) {

            const cardText = card.textContent.toLowerCase();

            if (cardText.includes(searchText)) {
                card.classList.remove("hidden");
                visibleCount++;
            } else {
                card.classList.add("hidden");
            }

        });

        if (searchText === "") {
            searchMessage.textContent = "";
        } else if (visibleCount === 0) {
            searchMessage.textContent = "No matching items found.";
        } else {
            searchMessage.textContent =
                visibleCount + " matching item(s) found.";
        }
    }

    searchButton.addEventListener("click", searchItems);
    searchInput.addEventListener("input", searchItems);

    clearButton.addEventListener("click", function () {

        searchInput.value = "";

        document.querySelectorAll(".item-card").forEach(function (card) {
            card.classList.remove("hidden");
        });

        searchMessage.textContent = "";
    });


    // REPORT LOST / FOUND FUNCTIONALITY

    const itemForm = document.getElementById("itemForm");
    const formMessage = document.getElementById("formMessage");

    itemForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        formMessage.textContent = "Submitting your report...";
        formMessage.className = "form-message";

        const formData = {

            status: document.getElementById("itemStatus").value,
            item_name: document.getElementById("itemName").value.trim(),
            location: document.getElementById("itemLocation").value.trim(),
            date: document.getElementById("itemDate").value,
            description: document.getElementById("itemDescription").value.trim(),
            contact_email: document.getElementById("contactEmail").value.trim()

        };

        try {

            const response = await fetch("/api/items", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(formData)

            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to submit report.");
            }

            // Display newly submitted item
            addItemCard(result.item);

            formMessage.textContent = result.message;
            formMessage.className = "form-message success";

            itemForm.reset();

        } catch (error) {

            formMessage.textContent = error.message;
            formMessage.className = "form-message error";

            console.error("Report submission error:", error);

        }

    });


    // CREATE NEW ITEM CARD

    function addItemCard(item) {

        const card = document.createElement("div");
        card.className = "item-card";

        const image = document.createElement("div");
        image.className = "item-image";
        image.textContent = "📦";

        const details = document.createElement("div");
        details.className = "item-details";

        const status = document.createElement("span");
        status.className = "status " + item.status.toLowerCase();
        status.textContent = item.status;

        const heading = document.createElement("h3");
        heading.textContent = item.item_name;

        const location = document.createElement("p");
        location.textContent = "Location: " + item.location;

        const date = document.createElement("p");
        date.textContent = "Date: " + item.date;

        const description = document.createElement("p");
        description.textContent = item.description;

        details.append(status, heading, location, date, description);
        card.append(image, details);

        const sectionId =
            item.status === "LOST" ? "lost-items" : "found-items";

        const section = document.querySelector(
            "#" + sectionId + " .items-container"
        );

        section.prepend(card);

        // Reapply current search after adding a new item
        if (searchInput.value.trim() !== "") {
            searchItems();
        }
    }

});
