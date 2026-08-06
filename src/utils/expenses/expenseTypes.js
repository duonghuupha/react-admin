export const EXPENSE_TYPES = {
    DEBT: "debt",
    OTHER: "other",
};

export const EXPENSE_TYPE_OPTIONS = [
    {
        value: EXPENSE_TYPES.DEBT,
        label: "Chi công nợ",
    },
    {
        value: EXPENSE_TYPES.OTHER,
        label: "Chi khác",
    },
];

export const EXPENSE_TYPE_LABELS = {
    [EXPENSE_TYPES.DEBT]: "Chi công nợ",
    [EXPENSE_TYPES.OTHER]: "Chi khác",
};