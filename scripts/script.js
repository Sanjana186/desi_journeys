const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    if (themeToggle) themeToggle.textContent = "☀";
}
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        themeToggle.textContent = isDark ? "☀" : "🌙";
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}
const contactForm = document.getElementById("contactForm");
if (contactForm){
    contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        document.getElementById("formMessage").textContent = "Please fill all fields.";
        return;
    }

    const API_URL = "https://desi-journeys.onrender.com/api/contact";

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, message }),
        });

        if (res.ok) {
            document.getElementById("formMessage").textContent = "Message sent successfully!";
            contactForm.reset();
        } else {
            document.getElementById("formMessage").textContent = "Failed to send message. Please try again.";
        }
    } catch (err) {
        document.getElementById("formMessage").textContent = "Error connecting to server.";
    }
});

}