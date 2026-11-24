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

