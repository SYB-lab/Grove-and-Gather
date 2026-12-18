
function filterMenu(category) {

    let items = document.querySelectorAll(".menu-card");

    items.forEach(function(item) {

        if (category === "all") {
            item.style.display = "block";
        }

        else if (item.dataset.category === category) {
            item.style.display = "block";
        }

        else {
            item.style.display = "none";
        }

    });

}
