function FormField({type="text", format, label, name, value, onChange, options = [], placeholder, disabled = false, rows = 3, col}){
    const handleChange = (e) => {
        let val = e.target.value;
        if(format === "number"){
            if(val === ""){
                onChange?.(name, "");
                return;
            }
            if (!/^\d*\.?\d*$/.test(val)) return;
        }
        onChange?.(name, val);
    };

    const resolveInputType = () => {
        if (format === "date") return "date";
        if (format === "datetime") return "datetime-local";
        if (format === "number") return "text";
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
                        onChange={onChange}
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
                    onChange={onChange}
                />
            );
        }
        return (
            <input
                className="form-control"
                name={name}
                type={resolveInputType()}
                value={value ?? ""}
                placeholder={placeholder}
                disabled={disabled}
                onChange={onChange}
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