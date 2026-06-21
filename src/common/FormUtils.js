export const validateForm = (formId) => {
    const form = document.getElementById(formId);
    if (!form) return true;
    let valid = true;
    const fields = form.querySelectorAll(
        "input[required], textarea[required], select[required]"
    );

    fields.forEach(item => {
        item.blur();
        const value = item.value?.trim?.() ?? item.value;
        if (!value) {
            valid = false;
        }
    });
    return valid;
};