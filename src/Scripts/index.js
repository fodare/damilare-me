document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("themeToggle");

    const handleToggleClick = () => {
        const element = document.documentElement;

        const isDark = element.classList.toggle("dark");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        themeToggle?.setAttribute(
            "aria-label",
            isDark ? "Switch to light theme" : "Switch to dark theme"
        );

        themeToggle?.setAttribute("aria-pressed", String(isDark));
    };

    themeToggle?.addEventListener("click", handleToggleClick);
});