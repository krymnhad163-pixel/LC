const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}
     const filterBtns = document.querySelectorAll(".filter-btn");

const cards = document.querySelectorAll(".special-card");

filterBtns.forEach(button=>{

button.addEventListener("click",()=>{

const activeBtn = document.querySelector(".filter-btn.active");

if (activeBtn) {
    activeBtn.classList.remove("active");
}

button.classList.add("active");

let filter = button.dataset.filter;

cards.forEach(card=>{

if(filter==="all"){

card.style.display="block";

}

else if(card.classList.contains(filter)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

});
    