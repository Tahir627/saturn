document.addEventListener("DOMContentLoaded", () => {
    const tabsContainer = document.getElementById("tabs-container");
    if (!tabsContainer) {
        return;
    }

    const buttons = Array.from(tabsContainer.querySelectorAll(".tab-button"));
    const panels = Array.from(tabsContainer.querySelectorAll(".tab-panel"));

    tabsContainer.addEventListener("click", (event) => {
        const clickedButton = event.target.closest(".tab-button");
        if (!clickedButton || !tabsContainer.contains(clickedButton)) {
            return;
        }

        const index = buttons.indexOf(clickedButton);
        if (index === -1) {
            return;
        }

        const isAlreadyActive = clickedButton.classList.contains("active");

        buttons.forEach((btn) => btn.classList.remove("active"));
        panels.forEach((panel) => panel.classList.remove("open"));

        if (isAlreadyActive) {
            return;
        }

        clickedButton.classList.add("active");
        if (panels[index]) {
            panels[index].classList.add("open");
        }
    });
});
