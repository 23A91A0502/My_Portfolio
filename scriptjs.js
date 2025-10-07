new Swiper('.card-wrapper', {
  loop: true,
  slidesPerView: 3,    // show 3 slides at once
  spaceBetween: 30,    // spacing between slides

  pagination: {
    el: '.swiper-pagination',
    clickable: true,   // make pagination bullets clickable
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // Optional: make it responsive
  breakpoints: {
    0: {
      slidesPerView: 1, // small screens
    },
    768: {
      slidesPerView: 2, // tablets
    },
    1024: {
      slidesPerView: 3, // desktops
    },
  }
});
function musai(){
                document.getElementsByClassName("mobile-options")[0].style = "left : -210px; top:0px;"
            }
function teruvu(){
                document.getElementsByClassName("mobile-options")[0].style = "left : 0px; top:0px;"
}
// Initialize EmailJS
// Initialize EmailJS
emailjs.init("r0hULequlyWf3uh-z"); // Replace with your actual public key

// Handle form submission
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const statusMsg = document.getElementById("status-msg");

  emailjs.sendForm("service_nwrpozg", "template_uyea425", this)
    .then(() => {
      statusMsg.innerText = "✅ Message sent successfully!";
      statusMsg.style.color = "green";
      this.reset();

      // Hide message after 5 seconds
      setTimeout(() => {
        statusMsg.innerText = "";
      }, 5000);
      
    }, (err) => {
      statusMsg.innerText = "❌ Failed to send. Please try again.";
      statusMsg.style.color = "red";
      console.error("Error:", err);

      // Hide message after 5 seconds
      setTimeout(() => {
        statusMsg.innerText = "";
      }, 5000);
    });
});

