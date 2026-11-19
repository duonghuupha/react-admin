export const formatMoney = (value) =>
    Number(value || 0).toLocaleString("vi-VN") + " đ";

export const formatDateTime = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleString("vi-VN");
};

// Ưu tiên bên phải mã giao dịch; nếu thiếu chỗ thì chuyển sang bên trái.
export const getPreviewPosition = (rect) => {
    const width = 390;
    const height = 480;
    const gap = 10;
    const margin = 12;

    let left = rect.right + gap;
    if (left + width > window.innerWidth - margin) {
        left = rect.left - width - gap;
    }
    left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));

    let top = rect.top;
    if (top + height > window.innerHeight - margin) {
        top = rect.bottom - height;
    }
    top = Math.max(margin, Math.min(top, window.innerHeight - height - margin));

    return { top, left };
};

// Dữ liệu minh họa. Khi tích hợp API, truyền loadDetails từ component cha.
export const getDemoData = (transaction) => {
    const isSeller = transaction?.transaction_type === "seller";
    const total = Number(transaction?.incurred_amount || 0);
    const paid = Number(transaction?.paid_amount || 0);

    if (isSeller) {
        return {
            type: "seller",
            code: transaction?.code,
            customer: transaction?.customer_name || "Khách hàng",
            date: transaction?.created_at,
            status: total > paid ? "Còn công nợ" : "Đã thanh toán",
            items: [
                {
                    name: "Thức ăn cho chó 3kg",
                    quantity: 1,
                    unit: "Bao",
                    price: total * 0.7,
                },
                {
                    name: "Vitamin tổng hợp",
                    quantity: 1,
                    unit: "Hộp",
                    price: total * 0.3,
                },
            ],
            total,
            paid,
            debt: total - paid,
        };
    }

    return {
        type: "receipt",
        code: transaction?.code,
        customer: transaction?.customer_name || "Khách hàng",
        date: transaction?.created_at,
        amount: paid || total,
        method: "Tiền mặt / Chuyển khoản",
        note: "Thu tiền công nợ khách hàng",
    };
};
