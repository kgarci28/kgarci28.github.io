async function includeComponent(placeholder) {
    const path = placeholder.dataset.include;

    try {
        const response = await fetch(path);
        if (!response.ok) {
            throw new Error(`${response.status} ${response.statusText}`);
        }

        const template = document.createElement("template");
        template.innerHTML = await response.text();

        const currentPath = window.location.pathname.replace(/\/$/, "/index.html");
        const links = template.content.querySelectorAll('nav[aria-label="Main navigation"] a');

        links.forEach((link) => {
            const linkPath = new URL(link.getAttribute("href"), document.baseURI).pathname;
            if (linkPath === currentPath) {
                link.setAttribute("aria-current", "page");
            }
        });

        placeholder.replaceWith(template.content);
    } catch (error) {
        console.error(`Could not load ${path}:`, error);
        placeholder.textContent = "This section could not be loaded.";
    }
}

const courseComponentsReady = Promise.all(
    Array.from(document.querySelectorAll("[data-include]"), includeComponent)
);