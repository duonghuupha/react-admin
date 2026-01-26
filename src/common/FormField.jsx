import { useEffect, useState } from "react";

function FormField({type="text", format, label, name, value, onChange, options = [], placeholder, disabled = false, rows = 3, col}){

    const [displayValue, setDisplayValue] = useState("");

    const formatCurrency = (val) => {
        if (val === "" || val === null || val === undefined) return "";
        return val
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    };

    const unFormatCurrency = (val) => {
        return val.replace(/\./g, "");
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
            if (!/^\d*$/.test(val)) return;

            setDisplayValue(formatCurrency(val));
            onChange?.(name, val);
            return;
        }

        onChange?.(name, val);
    };

    const resolveInputType = () => {
        if (format === "date") return "date";
        if (format === "datetime") return "datetime-local";
        return type;
    };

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
                            <option key={opt.value} value={opt.value}>
                                {opt.value}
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
        <div className={`form-group ${col}`}>
            {label && <label>{label}</label>}
            {renderField()}
        </div>
    );
}

export default FormField;