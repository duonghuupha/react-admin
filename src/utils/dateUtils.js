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

export const todayYear = () => {
    const today = new Date();

    //const day = String(today.getDate()).padStart(2, "0");
    //const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();

    return `${year}`;
};

export const todayDatabase = () => {
    return new Date().toISOString().slice(0, 10);
};

/**
 * Format ngày giờ dùng chung toàn hệ thống
 * Mặc định: H:i:s d-m-Y
 */
export const formatDateTime = (value, format = "H:i:s d-m-Y") => {
    if (!value) return "";

    const date = new Date(value);

    if (isNaN(date.getTime())) return "";

    const pad = (number) => String(number).padStart(2, "0");

    const formats = {
        H: pad(date.getHours()),
        i: pad(date.getMinutes()),
        s: pad(date.getSeconds()),
        d: pad(date.getDate()),
        m: pad(date.getMonth() + 1),
        Y: date.getFullYear()
    };

    return format.replace(/[HisdmY]/g, key => formats[key]);
};


export const formatDate = (value) => {
    if (!value) return "—";
    const parts = String(value).slice(0, 10).split("-");
    return parts.length === 3
        ? `${parts[2]}-${parts[1]}-${parts[0]}`
        : value;
};