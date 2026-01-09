const filters = document.querySelectorAll(".gallery-filters span");
const cards = document.querySelectorAll(".gallery-card");

filters.forEach(filter => {
    filter.addEventListener("click", () => {

        filters.forEach(f => f.classList.remove("active"));
        filter.classList.add("active");

        const category = filter.innerText;

        cards.forEach(card => {

            const cardCategory = card.querySelector(".gallery-tag").innerText;

            if(category === "All" || cardCategory === category){
                card.style.display = "block";
            }
            else {
                card.style.display = "none";
            }
        });
    });
});