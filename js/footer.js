document.getElementById("newsletter-form").addEventListener("submit", function(e){


    e.preventDefault();
    const email = document.getElementById("newsletter-email").value;
    const errorMns = document.getElementById("newsletter-error");

    if (!email.includes("@") || !email.includes(".")){
        errorMns.textContent = "Please enter a valid email address.";
        errorMns.style.color= "#e05a47";
        errorMns.classList.add("visible");
    }else {
        errorMns.textContent= "¡Thanks for subscribing to Esplore-X!";
        errorMns.style.color = "#FFFFFF";
        errorMns.classList.add("visible");
        this.reset();
    }
});