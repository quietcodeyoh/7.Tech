<!-- JAVASCRIPT -->
    <script>

    // MOBILE NAVIGATION
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    menuToggle.addEventListener("click", function () {
        nav.classList.toggle("show");
    });


    // SEARCH FUNCTION
    const searchInput = document.querySelector(".search-wrap input");

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase().trim();
        const sections = document.querySelectorAll(".section");

        sections.forEach(function (section) {

            const sectionText = section.textContent.toLowerCase();

            section.style.display = sectionText.includes(searchValue) ? "" : "none";

        });

    });


    // ACTIVE NAVIGATION LINK
    const navLinks = document.querySelectorAll(".nav a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");
            nav.classList.remove("show");

        });

    });


    // SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(link.getAttribute("href"));

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });


    // CONTACT FORM MESSAGE
    const messageForm = document.getElementById("messageForm");
    const formNote = document.getElementById("formNote");

    messageForm.addEventListener("submit", function (event) {

        event.preventDefault();

        formNote.textContent = "Your message has been submitted successfully!";
        formNote.style.color = "green";

        messageForm.reset();

    });

    </script>