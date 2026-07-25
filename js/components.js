// =================================
// Swami Digital Store
// Component Loader
// =================================


async function loadComponent(id, file){

    const element = document.getElementById(id);

    if(element){

        try{

            const response = await fetch(file);

            const data = await response.text();

            element.innerHTML = data;

            // Active Menu

const currentPage = window.location.pathname.split("/").pop();

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    if(link.getAttribute("href") === currentPage){

        link.classList.add("active");

    }

});


            // Mobile Menu Script

            const menuToggle = document.getElementById("menu-toggle");
           


            const navbarLinks = document.getElementById("nav-links");


if(menuToggle && navbarLinks){

    menuToggle.addEventListener("click", function(){

        navbarLinks.classList.toggle("active");

    });

}

        }

        catch(error){

            console.log("Component Error:", error);

        }

    }

}

// Active Menu

const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    if(link.getAttribute("href") === currentPage){

        link.classList.add("active");

    }

});

// Load Components
console.log("Navbar loading...");
loadComponent("navbar","components/navbar.html");

loadComponent("footer","components/footer.html");