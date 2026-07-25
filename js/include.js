async function loadComponent(id, file){

    const element = document.getElementById(id);

    if(element){

        try{

            const response = await fetch(file);

            const data = await response.text();

            element.innerHTML = data;

        }

        catch(error){

            console.log(error);

        }

    }

}


// Navbar only
loadComponent(
"navbar",
"components/navbar.html"
);


// Footer only if footer exists
if(document.getElementById("footer")){

loadComponent(
"footer",
"components/footer.html"
);

}