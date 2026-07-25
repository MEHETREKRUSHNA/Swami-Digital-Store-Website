// =================================
// Main JavaScript
// Swami Digital Store v3.0
// =================================



document.addEventListener(
"DOMContentLoaded",
()=>{



// Mobile Menu

const menuBtn = document.getElementById("menu-toggle");


const navLinks = document.querySelector(".nav-links");



if(menuBtn){


menuBtn.addEventListener(
"click",
()=>{


navLinks.classList.toggle("active");


});

}


// Dark Mode


const themeBtn = document.getElementById(
"theme-toggle"
);



if(themeBtn){


themeBtn.addEventListener(
"click",
()=>{


document.body.classList.toggle(
"dark"
);



if(document.body.classList.contains("dark")){


themeBtn.innerHTML="☀️";


localStorage.setItem(
"theme",
"dark"
);


}

else{


themeBtn.innerHTML="🌙";


localStorage.setItem(
"theme",
"light"
);


}


});

}



// Saved Theme


const savedTheme = localStorage.getItem(
"theme"
);



if(savedTheme==="dark"){


document.body.classList.add(
"dark"
);


}





// Scroll Animation


window.addEventListener(
"scroll",
()=>{


const navbar =
document.querySelector(".navbar");



if(navbar){


if(window.scrollY>50){


navbar.style.background=
"rgba(255,255,255,0.98)";


}

else{


navbar.style.background=
"rgba(255,255,255,0.9)";


}


}


});



});

/* =====================================
   Premium Home Page JavaScript
===================================== */



// Sales Counter Animation

const counters = document.querySelectorAll(".counter-box h2");


counters.forEach(counter => {


let target = parseInt(counter.innerText);

let count = 0;


let updateCounter = setInterval(()=>{


count += Math.ceil(target / 100);


if(count >= target){

count = target;

clearInterval(updateCounter);

}


counter.innerText = count + "+";


},30);



});






// FAQ Accordion


const faqBoxes = document.querySelectorAll(".faq-box");


faqBoxes.forEach(box=>{


box.addEventListener("click",()=>{


box.classList.toggle("active");


});


});

document.addEventListener("DOMContentLoaded", function(){

    let timerBoxes = document.querySelectorAll(".timer");


    if(timerBoxes.length > 0){


        function updateTimer(){


            let now = new Date();


            // आज रात्री 12 वाजता

            let midnight = new Date();

            midnight.setHours(24,0,0,0);



            let difference = midnight - now;



            let hours = Math.floor(
                difference / (1000 * 60 * 60)
            );


            let minutes = Math.floor(
                (difference % (1000 * 60 * 60)) / (1000 * 60)
            );


            let seconds = Math.floor(
                (difference % (1000 * 60)) / 1000
            );



            let timeText =

            String(hours).padStart(2,'0')
            + " : " +

            String(minutes).padStart(2,'0')
            + " : " +

            String(seconds).padStart(2,'0');



            timerBoxes.forEach(function(timerBox){

                timerBox.innerHTML = timeText;

            });


        }



        updateTimer();


        setInterval(updateTimer,1000);


    }


});