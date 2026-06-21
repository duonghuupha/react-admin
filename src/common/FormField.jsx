import { useEffect, useState, useRef } from "react";
import Flatpickr from "react-flatpickr";
import Select from "react-select";
import "flatpickr/dist/flatpickr.css";

function FormField({type="text", format, label, name, value, onChange, options = [], placeholder, disabled = false, rows = 3, col, required = false, min, max, error}){

    const [displayValue, setDisplayValue] = useState("");

    const formatCurrency = (val) => {
        if (val === "" || val == null) return "";
        const [int, dec] = val.toString().split(".");
        const intFormatted = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        return dec !== undefined ? `${intFormatted},${dec}` : intFormatted;
    };

    const unFormatCurrency = (val) => {
        return val.replace(/\./g, "").replace(",", ".");
    };

    useEffect(() => {
        if (format === "currency") {
            setDisplayValue(formatCurrency(value));
        } else {
            setDisplayValue(value ?? "");
        }
    }, [value, format]);

    const handleChange = (e) => {
        let val = e.target.value;
        if (format === "number") {
            if (!/^\d*$/.test(val)) return;
        }
        if (format === "currency") {
            val = unFormatCurrency(val);
            if (!/^\d*\.?\d*$/.test(val)) return;
            setDisplayValue(formatCurrency(val));
        }
        const err = validate(val);
        setErrorMsg(err);
        // Luôn cập nhật parent
        onChange?.(name, val);
    };

    const handleBlur = () => {
        const err = validate(value);
        setErrorMsg(err);
    };

    const resolveInputType = () => {
        if (format === "date") return "date";
        if (format === "datetime") return "datetime-local";
        return type;
    };

    const [errorMsg, setErrorMsg] = useState("");

    const validate = (val) => {
        if(required && !val) return "Không được để trống";
        if(format === "number" || format === "currency") {
            const num = Number(val);
            if(min !== undefined && num < min) return `Giá trị phải lớn hơn hoặc bằng ${min}`;
            if(max !== undefined && num > max) return `Giá trị phải nhỏ hơn hoặc bằng ${max}`;
        }
        return "";
    }

    useEffect(() => {
        if(validateTrigger > 0) {
            const err = validate(value);
            setErrorMsg(err);
        }
    }, [validateTrigger]);

    const customSelectStyles = {
        control: (base, state) => ({
            ...base,
            minHeight: "38px",
            height: "38px",
            fontSize: "14px",              // 👈 thêm
            fontFamily: "inherit",         // 👈 thêm
            lineHeight: "1.5",             // 👈 thêm
            borderColor: state.isFocused ? "#86b7fe" : "#ced4da",
            boxShadow: state.isFocused ? "0 0 0 0.2rem rgba(13,110,253,.25)" : "none",
        }),

        valueContainer: (base) => ({
            ...base,
            height: "38px",
            padding: "0 12px",
            fontSize: "14px",
        }),

        singleValue: (base) => ({
            ...base,
            fontSize: "14px",
            color: "#212529", // giống bootstrap
        }),

        input: (base) => ({
            ...base,
            fontSize: "14px",
            margin: 0,
            padding: 0
        }),

        placeholder: (base) => ({
            ...base,
            fontSize: "14px",
            color: "#6c757d" // màu placeholder bootstrap
        }),

        menu: (base) => ({
            ...base,
            fontSize: "14px",
            fontFamily: "inherit"
        }),

        option: (base, state) => ({
            ...base,
            fontSize: "14px",
            fontFamily: "inherit",
            padding: "8px 12px",
            backgroundColor: state.isFocused ? "#f8f9fa" : "#fff",
            color: "#212529"
        }),

        menuPortal: base => ({
            ...base,
            zIndex: 9999
        })
    };

    const renderField = () => {
        if(type === "select"){
            const selectOptions = options.map(opt => ({value: opt.id, label: opt.name}));
            const selectValue = selectOptions.find(opt => opt.value === value) || null;
            return (
                <Select
                    options={selectOptions}
                    value={selectValue}
                    onChange={(selected) => {
                        onChange?.(name, selected ? selected.value : "");
                        const err = validate(selected ? selected.value : "");
                        setErrorMsg(err);
                    }}
                    onBlur={handleBlur}
                    isClearable
                    isSearchable
                    placeholder={placeholder || "--Chọn--"}
                    isDisabled={disabled}
                    styles={customSelectStyles}
                    menuPortalTarget={document.body}
                />  
            );
        }
        if(type === "textarea"){
            return (
                <textarea
                    className="form-control"
                    name={name}
                    row={rows}
                    value={value ?? ""}
                    placeholder={placeholder}
                    onChange={handleChange}
                    style={{"resize": 'none'}}
                    onBlur={handleBlur}
                />
            );
        }
        if(type === "date"){
            return (
                <Flatpickr
                    className="form-control"
                    value={value || ""}
                    options={{
                        dateFormat: "d/m/Y",
                        allowInput: true
                    }}
                    placeholder="dd/mm/yyyy"
                    onChange={(dates, dateStr) => {
                        onChange?.(name, dateStr);
                        const err = validate(dateStr);
                        setErrorMsg(err);
                    }}
                    onClose={(dates, dateStr) => {
                        const err = validate(dateStr);
                        setErrorMsg(err);
                    }}
                    onReady={(selectedDates, dateStr, instance) => {
                        const btn = document.createElement("button");
                        btn.type = "button";
                        btn.innerHTML = '<i class="bi bi-x-circle"></i> Xóa';
                        btn.className = "btn btn-sm btn-outline-danger fp-clear-btn";
                        btn.onclick = () => {
                            instance.clear();
                            onChange?.(name, '');
                        };

                        instance.calendarContainer.appendChild(btn);
                    }}
                    disabled={disabled}
                />
            );
        }
        return (
            <input
                className="form-control"
                name={name}
                type={resolveInputType()}
                value={format === "currency" ? displayValue : value ?? ""}
                placeholder={placeholder}
                disabled={disabled}
                onChange={handleChange}
                onBlur={handleBlur}
            />
        );
    };

    return (
        <div className={`form-group ${col} ${errorMsg ? "has-error" : ""}`}>
            {label && <label>{label} {required && <span className="red">(*) </span>}</label>}
            {renderField()}
            {errorMsg &&
                <div className="form-error">
                    {errorMsg}
                </div>
            }
        </div>
    );
}

export default FormField;