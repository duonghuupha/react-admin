import { useEffect, useState, useRef } from "react";
import Flatpickr from "react-flatpickr";
import Select from "react-select";
import "flatpickr/dist/flatpickr.css";

function FormField({type="text", className, format, label, labelAction, name, value, onChange, options = [], placeholder, disabled = false, rows, col, required = false, min, max, error, noOptionsMessage, formatOptionLabel, onInputChange, selectMinHeight = 38}){

    const [displayValue, setDisplayValue] = useState("");
    const [isEditing, setIsEditing] = useState(false);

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
        if(isEditing) return; // Nếu đang chỉnh sửa thì không cập nhật displayValue

        if (format === "currency") {
            setDisplayValue(formatCurrency(value));
        } else {
            setDisplayValue(value ?? "");
        }
    }, [value, format, isEditing]);

    const handleChange = (e) => {
        let val = e.target.value;
        if (format === "currency") {
            val = unFormatCurrency(val);
            if (!/^\d*\.?\d*$/.test(val)) return;
            setDisplayValue(formatCurrency(val));
        }

        if (format === "number") {
            if (!/^\d*$/.test(val)) return;
        }
        const err = validate(val);
        setErrorMsg(err);

        // LUÔN cập nhật parent
        onChange?.(name, val);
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

    const customSelectStyles = {
        control: (base, state) => ({
            ...base,
            minHeight: `${selectMinHeight}px`,
            height: `${selectMinHeight}px`,
            fontSize: "14px",              // 👈 thêm
            fontFamily: "inherit",         // 👈 thêm
            lineHeight: "1.5",             // 👈 thêm
            borderColor: state.isFocused ? "#86b7fe" : "#ced4da",
            boxShadow: state.isFocused ? "0 0 0 0.2rem rgba(13,110,253,.25)" : "none",
        }),

        valueContainer: (base) => ({
            ...base,
            height: `${selectMinHeight}px`,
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
            //const selectOptions = options.map(opt => ({value: opt.id, label: opt.name}));
            const selectValue = options.find(opt => opt.value === value) || null;
            return (
                <Select
                    options={options}
                    value={selectValue}
                    onChange={(selected) => {
                        onChange?.(name, selected ? selected.value : "");
                    }}
                    isClearable
                    isSearchable
                    filterOption={null}
                    openMenuOnFocus={true}
                    placeholder={placeholder || "--Chọn--"}
                    isDisabled={disabled}
                    styles={customSelectStyles}
                    menuPortalTarget={document.body}
                    noOptionsMessage={noOptionsMessage}
                    formatOptionLabel={formatOptionLabel}
                    onInputChange={onInputChange}
                />  
            );
        }
        if(type === "textarea"){
            return (
                <textarea
                    className={`form-control ${className || ""}`}
                    name={name}
                    value={value ?? ""}
                    placeholder={placeholder}
                    onChange={handleChange}
                    style={{
                        resize: "none",
                        ...(rows ? { height: `${rows}px` } : {})
                    }}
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
                    }}
                    style={{height: selectMinHeight+'px'}}
                    onReady={(selectedDates, dateStr, instance) => {
                        if(!instance || !instance.calendarContainer){
                            return;
                        }
                        // khong tao lai nut neu da ton tai
                        if(instance.calendarContainer.querySelector(".fp-clear-btn")){
                            return;
                        }
                        const btn = document.createElement("button");
                        btn.type = "button";
                        btn.innerHTML = '<i class="bi bi-x-circle"></i> Xóa';
                        btn.className = "btn btn-sm btn-outline-danger fp-clear-btn";
                        btn.onclick = () => {
                            if(!instance || !instance.calendarContainer){
                                return;
                            }
                            instance.clear();
                            onChange?.(name, "");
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
                style={{height: selectMinHeight+'px'}}
                onFocus={() => {
                    if(format === "currency") {
                        setIsEditing(true);
                        setDisplayValue(unFormatCurrency(displayValue));
                    }   
                }}
                onBlur={() => {
                    if(format === "currency") {
                        setIsEditing(false);
                        setDisplayValue(formatCurrency(displayValue));
                    }
                }}
            />
        );
    };

    return (
        <div className={`form-group ${col} ${errorMsg ? "has-error" : ""}`}>
            {label && (
                <div className="form-field-label">
                    <label>
                        {label} {required && <span className="red">(*) </span>}
                    </label>

                    {labelAction && (
                        <div className="form-field-label-action">
                            {labelAction}
                        </div>
                    )}
                </div>
            )}
            {renderField()}
            {errorMsg&& <div className="form-error">{errorMsg}</div>}
        </div>
    );
}

export default FormField;