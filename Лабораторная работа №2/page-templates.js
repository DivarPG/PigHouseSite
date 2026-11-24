export const landingHTML = `
    <!-- Hero -->
    <section class="hero" aria-label="hero-title">
        <div>
            <h1 id="hero-title">Всё о хрюшах</h1>
            <p>Мини-пиги умные, чистоплотные и очень любопытные. Знакомьтесь с ними поближе.</p>
            <a class="btn" href="/pigs" data-route>Смотреть хрюш</a>
        </div>

        <svg class="hero__art" viewBox="0 0 240 220" aria-hidden="true" focusable="false">
            <g stroke-linejoin="round" stroke-width="12" class="pig-ear">
                <polygon points="55,75 50,25 100,45"/>
                <polygon points="185,75 190,25 140,45"/>
            </g>
            <ellipse class="pig-head" cx="120" cy="120" rx="85" ry="80"/>
            <circle class="pig-cheek" cx="62" cy="138" r="13"/>
            <circle class="pig-cheek" cx="178" cy="138" r="13"/>
            <circle class="pig-eye" cx="88" cy="105" r="8"/>
            <circle class="pig-eye" cx="152" cy="105" r="8"/>
            <ellipse class="pig-snout" cx="120" cy="140" rx="40" ry="29"/>
            <ellipse class="pig-nostril" cx="107" cy="140" rx="5" ry="9"/>
            <ellipse class="pig-nostril" cx="133" cy="140" rx="5" ry="9"/>
        </svg>
    </section>

    <!-- Слайдер -->
    <section class="section" aria-label="facts-title">
        <h2 id="facts-title">Интересно знать</h2>

        <simple-carousel aria-label="Интересные факты о хрюшах">
            <div class="carousel-slide">
                <div class="slide-text">
                    <strong>Умницы</strong>
                    <span>Хрюши быстро учат команды и узнают своё имя.</span>
                </div>
            </div>
            <div class="carousel-slide">
                <div class="slide-text">
                    <strong>Грязевые ванны</strong>
                    <span>Свиньи почти не потеют, поэтому в жару охлаждаются в воде и грязи.</span>
                </div>
            </div>
            <div class="carousel-slide">
                <div class="slide-text">
                    <strong>Долгая дружба</strong>
                    <span>Мини-пиги живут 12–20 лет.</span>
                </div>
            </div>
        </simple-carousel>
    </section>

    <!-- Аккордеон -->
    <section class="section" id="faq" aria-label="faq-title">
        <h2 id="faq-title">Частые вопросы</h2>

        <my-accordion>
            <my-accordion-item>
                <span slot="title">Правда, что мини-пиги не вырастают?</span>
                <p slot="content">Нет, «карманных» свиней не существует. Мини-пиги растут до 3–4 лет и обычно весят 30–70 кг.</p>
            </my-accordion-item>
            <my-accordion-item>
                <span slot="title">Чем кормить хрюшу?</span>
                <p slot="content">Специальным кормом для мини-пигов, овощами и зеленью. Сладкое и еду со стола лучше исключить.</p>
            </my-accordion-item>
            <my-accordion-item>
                <span slot="title">Ладят ли хрюши с кошками и собаками?</span>
                <p slot="content">Чаще всего да, но знакомить их нужно постепенно и на нейтральной территории.</p>
            </my-accordion-item>
        </my-accordion>
    </section>
`;

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

const monthFormat = new Intl.NumberFormat("ru", {
    style: "unit",
    unit: "month",
    unitDisplay: "long",
});

const yearFormat = new Intl.NumberFormat("ru", {
    style: "unit",
    unit: "year",
    unitDisplay: "long",
});

function formatAge(months) {
    if (months >= 12 && months % 12 === 0) {
        return yearFormat.format(months / 12);
    }
    return monthFormat.format(months);
}

function renderPigCard(pig) {
    return `
        <article class="card">
            <h3><a href="/pigs/${encodeURIComponent(pig.id)}" data-route>${escapeHtml(pig.name)}</a></h3>
            <dl class="facts">
                <dt>Возраст</dt><dd>${formatAge(pig.ageMonths)}</dd>
                <dt>Вес</dt><dd>${escapeHtml(pig.weightKg)} кг</dd>
                <dt>Окрас</dt><dd>${escapeHtml(pig.appearance.color)}</dd>
            </dl>
            <p>${escapeHtml(pig.description)}</p>
        </article>
    `;
}

export function renderCatalog(pigs) {
    const cards = pigs.map(renderPigCard).join("") || "<p>В каталоге пока нет хрюш.</p>";

    return `
        <section class="section" id="pigs" aria-labelledby="pigs-title">
            <h1 id="pigs-title">Наши хрюши</h1>
            <div class="catalog-actions">
                <a class="btn" href="/pigs/new" data-route>Добавить хрюшу</a>
            </div>
            <div class="grid">${cards}</div>
        </section>
    `;
}

export function renderPigDetails(pig) {
    const mark = pig.appearance.distinctiveMark || "Не указана";
    return `
        <section class="section pig-page">
            <h1>${escapeHtml(pig.name)}</h1>

            <article class="card pig-panel">
                <dl class="facts">
                    <dt>Возраст</dt><dd>${formatAge(pig.ageMonths)}</dd>
                    <dt>Вес</dt><dd>${escapeHtml(pig.weightKg)} кг</dd>
                    <dt>Окрас</dt><dd>${escapeHtml(pig.appearance.color)}</dd>
                    <dt>Особая примета</dt><dd>${escapeHtml(mark)}</dd>
                </dl>
                <p class="pig-description">${escapeHtml(pig.description)}</p>
                <div class="catalog-actions pig-detail-actions">
                    <a class="btn btn-icon" href="/pigs/${encodeURIComponent(pig.id)}/edit" data-route
                       aria-label="Редактировать" title="Редактировать">
                        <span class="material-symbols-outlined" aria-hidden="true">edit</span>
                    </a>
                    <button class="btn btn-icon btn-danger" type="button" data-delete
                            aria-label="Удалить запись" title="Удалить запись">
                        <span class="material-symbols-outlined" aria-hidden="true">delete</span>
                    </button>
                </div>
            </article>
            <p class="form-error" role="alert"></p>

            <dialog class="pig-dialog" aria-labelledby="delete-title" aria-describedby="delete-description">
                <h2 id="delete-title">Удалить запись?</h2>
                <p id="delete-description">«${escapeHtml(pig.name)}» исчезнет из каталога. Отменить удаление нельзя.</p>
                <form class="catalog-actions pig-dialog-actions" method="dialog">
                    <button class="btn btn-text" value="cancel" autofocus>Отмена</button>
                    <button class="btn btn-danger" value="delete">Удалить</button>
                </form>
            </dialog>
        </section>
    `;
}

export function renderPigForm(pig) {
    const title = pig ? "Редактирование хрюши" : "Добавление хрюши";
    const cancelUrl = pig ? `/pigs/${encodeURIComponent(pig.id)}` : "/pigs";
    return `
        <section class="section pig-page">
            <h1>${title}</h1>

            <form class="pig-form pig-panel">
                <fieldset>
                    <legend>Основное</legend>
                    <div class="pig-form-fields">
                        <label class="pig-field-wide">Имя
                            <input name="name" required maxlength="60" value="${escapeHtml(pig?.name ?? "")}">
                        </label>
                        <label>Возраст (в месяцах)
                            <input name="ageMonths" type="number" required min="0" max="360" step="1"
                                   value="${escapeHtml(pig?.ageMonths ?? "")}">
                        </label>
                        <label>Вес (кг)
                            <input name="weightKg" type="number" required min="0.1" max="500" step="any"
                                   value="${escapeHtml(pig?.weightKg ?? "")}">
                        </label>
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Внешность</legend>
                    <div class="pig-form-fields">
                        <label>Окрас
                            <input name="color" required maxlength="80" value="${escapeHtml(pig?.appearance.color ?? "")}">
                        </label>
                        <label>Особая примета
                            <input name="distinctiveMark" maxlength="160"
                                   value="${escapeHtml(pig?.appearance.distinctiveMark ?? "")}">
                        </label>
                    </div>
                </fieldset>

                <label>Описание
                    <textarea name="description" maxlength="1000" rows="4">${escapeHtml(pig?.description ?? "")}</textarea>
                </label>
                <p class="form-error" role="alert"></p>
                <div class="catalog-actions pig-form-actions">
                    <a href="${cancelUrl}" data-route>Отмена</a>
                    <button class="btn" type="submit">Сохранить</button>
                </div>
            </form>
        </section>
    `;
}
