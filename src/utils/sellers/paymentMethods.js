/**
 * Phuong thuc thanh toan
 */

export const PAYMENT_METHOD = {
    CASH: 1,
    BANK: 2,
    BOTH: 3,
};

/**
 * Danh sach phuong thuc thanh toan
 * DUng cho FormField select
 */

export const PAYMENT_METHOD_OPTIONS = [
    { value: PAYMENT_METHOD.CASH, label: "Tiền mặt" },
    { value: PAYMENT_METHOD.BANK, label: "Chuyển khoản" },
    { value: PAYMENT_METHOD.BOTH, label: "Tiền mặt + Chuyển khoản" },
];

/**
 * Cau honh field hien thi theo phuong thuc thanh toan
 */

export const PAYMENT_FIELDS = {
    [PAYMENT_METHOD.CASH]: [
        { name: "cash_amount", label: "Tiền mặt" }
    ],
    [PAYMENT_METHOD.BANK]: [
        { name: "bank_amount", label: "Chuyển khoản" }
    ],
    [PAYMENT_METHOD.BOTH]: [
        { name: "cash_amount", label: "Tiền mặt" },
        { name: "bank_amount", label: "Chuyển khoản" }
    ]
};