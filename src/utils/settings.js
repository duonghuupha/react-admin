export const getSettings = () => {
    const value = localStorage.getItem("settings");
    return value ? JSON.parse(value) : {};
};