document.addEventListener("DOMContentLoaded", function () {
    console.log("Сайт Андрея Макарова успешно загружен.");

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".navigation a").forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage ||
            (currentPage === "" && linkPage === "index.html")) {
            link.classList.add("active");
        }
    });
});