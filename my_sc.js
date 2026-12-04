const searchAliases = new Map([
    ["b站", "a7"],
    ["microsoft bing", "a2"],
]);

const siteGroups = Array.from(document.querySelectorAll("body > h2"), (heading) => {
    const links = [];

    for (
        let element = heading.nextElementSibling;
        element && element.tagName !== "H2";
        element = element.nextElementSibling
    ) {
        if (element.matches("a[href]")) {
            links.push(element);
        }
    }

    return { heading, links };
});

const nonSearchContent = document.querySelectorAll("body > img, body > h3");

function myclick(event) {
    event.preventDefault();

    const query = document.getElementById("s").value.trim().toLowerCase();
    const showAll = !query || query === "清空" || query === "clean";
    const aliasId = searchAliases.get(query);
    let resultCount = 0;

    for (const { heading, links } of siteGroups) {
        const categoryMatches =
            !showAll && heading.textContent.toLowerCase().includes(query);
        let groupHasResults = false;

        for (const link of links) {
            const linkText = `${link.textContent} ${link.getAttribute("href")}`.toLowerCase();
            const isVisible =
                showAll ||
                categoryMatches ||
                linkText.includes(query) ||
                link.id === aliasId;

            link.style.display = isVisible ? "" : "none";
            if (isVisible) {
                groupHasResults = true;
                resultCount++;
            }
        }

        heading.style.display = showAll || groupHasResults ? "" : "none";
    }

    for (const element of nonSearchContent) {
        element.style.display = showAll ? "" : "none";
    }

    const status = document.getElementById("search-status");
    status.hidden = showAll || resultCount > 0;
    status.textContent = resultCount ? "" : `没有找到“${query}”相关的网站。`;
}

document.getElementById("search-form").addEventListener("submit", myclick);
