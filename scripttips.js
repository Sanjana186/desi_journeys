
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
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        if (!name || !email || !message) {
            document.getElementById("formMessage").textContent = "Please fill all fields.";
            return;
        }
        localStorage.setItem("contactData", JSON.stringify({ name, email, message }));
        document.getElementById("formMessage").textContent = "Message sent successfully!";
        contactForm.reset();
    });
}

// Wait for DOM to load before running feature cards code
document.addEventListener("DOMContentLoaded", () => {
    const features = [
        { title: "Pack Light", description: "Carry only essentials to make your travel hassle-free." },
        { title: "Stay Hydrated", description: "Drink enough water, especially during long journeys." },
        { title: "Local Cuisine", description: "Try authentic local food to enjoy the culture fully." },
        { title: "Travel Insurance", description: "Always have travel insurance for emergencies." },
        { title: "Respect Local Customs", description: "Be mindful of cultural traditions and dress codes." },
        { title: "Plan Ahead", description: "Research your destinations to make the most of your trip." }
    ];
    const featureContainer = document.getElementById("featureCards");
    if (featureContainer) {
        features.forEach(feature => {
            const card = document.createElement("div");
            card.classList.add("feature-card");
            card.innerHTML = `
                <h3>${feature.title}</h3>
                <p>${feature.description}</p>
            `;
            featureContainer.appendChild(card);
        });
    }
});