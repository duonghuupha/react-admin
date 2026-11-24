export const getSettings = () => {
    const value = localStorage.getItem("settings");
    return value ? JSON.parse(value) : {};
};

export const formatMoney = (value) =>
    Number(value || 0).toLocaleString("vi-VN") + " đ";