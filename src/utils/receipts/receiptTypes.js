export const RECEIPT_TYPES = {
    DEBT: "debt",
    OTHER: "other",
};

export const RECEIPT_TYPE_OPTIONS = [
    {
        value: RECEIPT_TYPES.DEBT,
        label: "Thu công nợ",
    },
    {
        value: RECEIPT_TYPES.OTHER,
        label: "Thu khác",
    },
];

export const RECEIPT_TYPE_LABELS = {
    [RECEIPT_TYPES.DEBT]: "Thu công nợ",
    [RECEIPT_TYPES.OTHER]: "Thu khác",
};