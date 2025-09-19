  const form = document.getElementById("contact-form");

  form.addEventListener("submit", async function (e) {
    e.preventDefault(); // Prevent form from refreshing

    const formData = new FormData(form);

    // Send form data to Formspree
    const response = await fetch(form.action, {
      method: "POST",
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      alert("Message Sent!");
      form.reset(); // Clear form after submission
    } else {
      alert("There was an error. Please try again.");
    }
  });


  const toggle = document.getElementById('menu-toggle');
  const nav = document.querySelector('.nav-links');

  toggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });
