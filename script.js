// ---------- Theme toggle ----------
const themeToggle = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    if (themeToggle) themeToggle.textContent = "☀️";
} else if (themeToggle) {
    themeToggle.textContent = "🌙";
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        themeToggle.textContent = isDark ? "☀️" : "🌙";
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}

// ---------- Language switching ----------
const htmlLangMap = {
    ru: "ru",
    uz: "uz",
    en: "en"
};

function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
        const key = el.dataset.i18nPh;
        if (dict[key]) el.placeholder = dict[key];
    });

    document.documentElement.lang = htmlLangMap[lang] || "ru";

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    localStorage.setItem("lk-lang", lang);
}

document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.lang);
    });
});

const savedLang = localStorage.getItem("lk-lang") || "ru";
applyLanguage(savedLang);

// ---------- Contact form (Telegram) ----------

// ⚠️ Не храните токен в JS на реальном сайте.
// Если этот токен уже публиковался, создайте новый через BotFather.
const TOKEN = "8913692960:AAFrhplr8eda0oojW4Y77k2Bun_bUJNYKLM";
const CHAT_ID = "7199254470";

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        const text = `📩 Новая заявка

👤 Имя: ${name}

📧 Email: ${email}

📱 Телефон: ${phone}

💬 Сообщение:
${message}`;

        try {
            const response = await fetch(
                `https://api.telegram.org/bot${TOKEN}/sendMessage`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        chat_id: CHAT_ID,
                        text: text
                    })
                }
            );

            const result = await response.json();

            console.log("Ответ Telegram:", result);

            if (result.ok) {
                alert("✅ Сообщение успешно отправлено!");
                this.reset();
            } else {
                alert("❌ Ошибка Telegram:\n" + result.description);
                console.error(result);
            }

        } catch (error) {
            console.error("Ошибка:", error);
            alert("❌ Ошибка соединения.\nОткройте F12 → Console.");
        }
    });
}