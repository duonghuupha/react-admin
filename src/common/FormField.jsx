import { useEffect, useState } from "react";

function FormField({type="text", format, label, name, value, onChange, options = [], placeholder, disabled = false, rows = 3, col, required = false, min, max, error,}){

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
            if (val === "") {
                onChange?.(name, "");
                return;
            }
            if (!/^\d*$/.test(val)) return;
            onChange?.(name, val);
            return;
        }
        if (format === "currency") {
            val = unFormatCurrency(val);
            if (!/^\d*\.?\d*$/.test(val)) return;
            setDisplayValue(formatCurrency(val));
            onChange?.(name, val);
            return;
        }

        const err = validate(val);
        setErrorMsg(err);
        if(!err){
            onChange?.(name, val);
        }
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

    const formatDate = (value) => {
        const digits = value.replace(/\D/g, "").slice(0, 8);
        const parts = [];
        if (digits.length >= 2) {
            parts.push(digits.slice(0, 2));
        }
        if (digits.length >= 4) {
            parts.push(digits.slice(2, 4));
        }
        if (digits.length > 4) {
            parts.push(digits.slice(4));
        }
        return parts.join("/");
    }

    const renderField = () => {
        if(type === "select"){
            return (
                <div className="select-box">
                    <select
                        className="form-control"
                        name={name}
                        value={value ?? ""}
                        disabled={disabled}
                        onChange={handleChange}
                    >
                        <option value="">--Chọn--</option>
                        {options.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                                {opt.title}
                            </option>
                        ))}
                    </select>
                    <span className="select-arrow">
                        <i className="bi bi-arrow-down-circle-fill"></i>
                    </span>
                </div>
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
                />
            );
        }
        if(type === "checkbox"){
            return (
                <div className="form-check">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        name={name}
                        checked={value === 1 || value === true}
                        onChange={(e) =>
                        onChange({
                            target: {
                            name,
                            value: e.target.checked ? 1 : 0
                            }
                        })
                        }
                    />
                </div>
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
            />
        );
    };

    return (
        <div className={`form-group ${col} ${errorMsg ? "has-error" : ""}`}>
            {label && <label>{label} {required && <span className="red">(*) </span>}</label>}
            {renderField()}
            {errorMsg&& <div className="form-error">{errorMsg}</div>}
        </div>
    );
}

export default FormField;