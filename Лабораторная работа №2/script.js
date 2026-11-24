import {landingHTML} from "./page-templates.js";

const main = document.querySelector("#main");

const router = () => {
    const path = location.pathname.replace(/\/+$/, "") || "/";

    if (path === "/" || path === "/index.html") {
        main.innerHTML = landingHTML;
        if (location.hash === "#faq") main.querySelector("#faq")?.scrollIntoView();
        return;
    }

    main.innerHTML = '<h1>Страница не найдена</h1><a href="/" data-route>На главную</a>';
}

const navigate = (url, replace = false) => {
    if (url !== location.pathname + location.search + location.hash) {
        if (replace) history.replaceState(null, "", url);
        else history.pushState(null, "", url);
    }
    if (!location.hash) window.scrollTo(0, 0);
    router();
}

document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0
        || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest("a[data-route]");
    if (!link) return;

    event.preventDefault();
    navigate(link.getAttribute("href"));
});

window.addEventListener("popstate", router);
router();
