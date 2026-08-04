export const toDisplayDate = (date) => {
    if (!date) return "";

    const [year, month, day] = date.split("-");
    return `${day}/${month}/${year}`;
};

export const toDatabaseDate = (date) => {
    if (!date) return "";

    const [day, month, year] = date.split("/");
    return `${year}-${month}-${day}`;
};

export const todayDisplay = () => {
    const today = new Date();

    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();

    return `${day}/${month}/${year}`;
};

export const todayDatabase = () => {
    return new Date().toISOString().slice(0, 10);
};