import {pigs as initialPigs} from "./pigs.js";

const storageKey = "pig-house.catalog";

export const readPigs = () => {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) {
        savePigs(initialPigs);
        return initialPigs;
    }

    const pigs = JSON.parse(saved);
    if (!Array.isArray(pigs) || !pigs.every(isPig)
        || new Set(pigs.map(pig => pig.id)).size !== pigs.length) {
        throw new Error("Некорректные данные каталога.");
    }
    return pigs;
}

export const isPig = (pig) => {
    return pig !== null && typeof pig === "object"
        && typeof pig.id === "string" && /^[a-z0-9-]+$/.test(pig.id) && pig.id !== "new"
        && typeof pig.name === "string" && typeof pig.description === "string"
        && Number.isInteger(pig.ageMonths) && pig.ageMonths >= 0 && pig.ageMonths <= 360
        && Number.isFinite(pig.weightKg) && pig.weightKg >= 0.1 && pig.weightKg <= 500
        && typeof pig.appearance?.color === "string"
        && typeof pig.appearance?.distinctiveMark === "string";
}

export const savePigs = (pigs) => {
    localStorage.setItem(storageKey, JSON.stringify(pigs));
}

export const savePig = (id, data) => {
    const pigs = readPigs();
    const pig = {...data, id: id ?? crypto.randomUUID()};

    if (id === undefined) {
        pigs.push(pig);
    } else {
        const index = pigs.findIndex(item => item.id === id);
        if (index === -1) throw new Error("Эта хрюша больше не найдена.");
        pigs[index] = pig;
    }

    savePigs(pigs);
    return pig;
}

export const deletePig = (id) => {
    const pigs = readPigs();
    savePigs(pigs.filter(pig => pig.id !== id));
}

export const readPigForm = (form) => {
    const fields = new FormData(form);
    const name = readText(fields, "name", "Имя", 60, true);
    const ageMonths = Number(fields.get("ageMonths"));
    const weightKg = Number(fields.get("weightKg"));

    if (!fields.get("ageMonths")?.trim() || !Number.isInteger(ageMonths)
        || ageMonths < 0 || ageMonths > 360) {
        throw new Error("Укажи возраст от 0 до 360 целых месяцев.");
    }
    if (!Number.isFinite(weightKg) || weightKg < 0.1 || weightKg > 500) {
        throw new Error("Укажи вес от 0,1 до 500 кг.");
    }

    return {
        name,
        ageMonths,
        weightKg,
        description: readText(fields, "description", "Описание", 1000),
        appearance: {
            color: readText(fields, "color", "Окрас", 80, true),
            distinctiveMark: readText(fields, "distinctiveMark", "Особая примета", 160),
        },
    };
}

export const readText = (fields, field, label, maxLength, required = false) => {
    const value = String(fields.get(field) ?? "").trim();
    if (required && value === "") throw new Error(`Заполни поле «${label}».`);
    if (value.length > maxLength) throw new Error(`Поле «${label}» слишком длинное.`);
    return value;
}
