import {landingHTML, renderCatalog, renderPigDetails, renderPigForm} from "./page-templates.js";
import {readPigs, savePig, deletePig, readPigForm} from "./pig-store.js";

const main = document.querySelector("#main");

const router = () => {
    const path = location.pathname.replace(/\/+$/, "") || "/";

    if (path === "/" || path === "/index.html") {
        main.innerHTML = landingHTML;
        if (location.hash === "#faq") main.querySelector("#faq")?.scrollIntoView();
        return;
    }

    const pigRoute = /^\/pigs\/([a-z0-9-]+)(\/edit)?$/.exec(path);
    if (path !== "/pigs" && !pigRoute) {
        main.innerHTML = '<h1>Страница не найдена</h1><a href="/" data-route>На главную</a>';
        return;
    }

    let pigs;
    try {
        pigs = readPigs();
    } catch {
        main.innerHTML = '<h1>Каталог недоступен</h1><p>Не удалось прочитать данные из хранилища браузера.</p>';
        return;
    }

    if (path === "/pigs") {
        main.innerHTML = renderCatalog(pigs);
        return;
    }

    if (path === "/pigs/new") {
        main.innerHTML = renderPigForm();
        main.querySelector("form").addEventListener("submit", submitPig);
        return;
    }

    const pig = pigs.find(item => item.id === pigRoute[1]);
    if (!pig) {
        main.innerHTML = '<h1>Хрюша не найдена</h1><a href="/pigs" data-route>В каталог</a>';
        return;
    }

    if (pigRoute[2]) {
        main.innerHTML = renderPigForm(pig);
        main.querySelector("form").addEventListener("submit", event => submitPig(event, pig.id));
    } else {
        main.innerHTML = renderPigDetails(pig);
        const dialog = main.querySelector(".pig-dialog");
        main.querySelector("[data-delete]").addEventListener("click", () => {
            dialog.returnValue = "";
            dialog.showModal();
        });
        dialog.addEventListener("close", () => {
            if (dialog.returnValue === "delete") removePig(pig);
        });
    }
}

const navigate = (url, replace = false) => {
    if (url !== location.pathname + location.search + location.hash) {
        if (replace) history.replaceState(null, "", url);
        else history.pushState(null, "", url);
    }
    if (!location.hash) window.scrollTo(0, 0);
    router();
}

const submitPig = (event, id) => {
    event.preventDefault();
    const feedback = main.querySelector("[role=alert]");
    try {
        const pig = savePig(id, readPigForm(event.currentTarget));
        navigate(`/pigs/${pig.id}`, true);
    } catch (error) {
        feedback.textContent = error instanceof DOMException
            ? "Не удалось сохранить запись в браузере."
            : error.message;
    }
}

const removePig = (pig) => {
    try {
        deletePig(pig.id);
        navigate("/pigs", true);
    } catch {
        main.querySelector("[role=alert]").textContent = "Не удалось удалить запись.";
    }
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
