
/* OPEN ENVELOPE */

function openLetter() {

    const envelope = document.querySelector(".envelope");

    envelope.classList.add("opened");

    // Wait for the opening animation
    setTimeout(() => {

        document.getElementById("envelope-screen")
            .classList.remove("active");

        document.getElementById("photo-screen")
            .classList.add("active");

    }, 1200);

}


/* SHOW LOVE LETTER */

function showMessage() {

    document.getElementById("photo-screen")
        .classList.remove("active");

    document.getElementById("message-screen")
        .classList.add("active");

}


/* GO BACK TO PHOTO */

function goBack() {

    document.getElementById("message-screen")
        .classList.remove("active");

    document.getElementById("photo-screen")
        .classList.add("active");

}
