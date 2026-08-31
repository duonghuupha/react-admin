function LabelPrintConfig(){
    return (
        <div className="import-label-config">
                                <div className="import-label-config-header">
                                    <div>
                                        <h5>
                                            <i className="bi bi-printer me-2"></i>
                                            Cấu hình in tem
                                        </h5>
                                        <span>
                                            Thiết lập kích thước tem và khoảng cách
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-light"
                                        onClick={
                                            resetLabelConfig
                                        }
                                        title="Khôi phục mặc định"
                                    >
                                        <i className="bi bi-arrow-counterclockwise"></i>
        
                                    </button>
                                </div>
                                <div className="import-label-config-body">
                                    <div className="config-field config-field-name">
                                        <label>Tên cấu hình</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={
                                                labelConfig.name
                                            }
                                            onChange={(e) =>
                                                updateLabelConfig(
                                                    "name",
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="config-field">
                                        <label>Rộng</label>
                                        <div className="input-group">
                                            <input
                                                type="number"
                                                min="10"
                                                className="form-control"
                                                value={
                                                    labelConfig.width
                                                }
                                                onChange={(e) =>
                                                    updateLabelConfig(
                                                        "width",
                                                        Number(
                                                            e.target.value
                                                        ) || 0
                                                    )
                                                }
                                            />
                                            <span className="input-group-text">
                                                mm
                                            </span>
                                        </div>
                                    </div>
                                    <div className="config-field">
                                        <label>
                                            Cao
                                        </label>
                                        <div className="input-group">
                                            <input
                                                type="number"
                                                min="10"
                                                className="form-control"
                                                value={
                                                    labelConfig.height
                                                }
                                                onChange={(e) =>
                                                    updateLabelConfig(
                                                        "height",
                                                        Number(
                                                            e.target.value
                                                        ) || 0
                                                    )
                                                }
                                            />
        
                                            <span className="input-group-text">
                                                mm
                                            </span>
        
                                        </div>
        
                                    </div>
        
        
        
                                    {/* GAP */}
        
                                    <div className="config-field">
        
                                        <label>
                                            Khoảng cách tem
                                        </label>
        
                                        <div className="input-group">
        
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.5"
                                                className="form-control"
                                                value={
                                                    labelConfig.gap
                                                }
                                                onChange={(e) =>
                                                    updateLabelConfig(
                                                        "gap",
                                                        Number(
                                                            e.target.value
                                                        ) || 0
                                                    )
                                                }
                                            />
        
                                            <span className="input-group-text">
                                                mm
                                            </span>
        
                                        </div>
        
                                    </div>
        
        
        
                                    {/* MARGIN LEFT */}
        
                                    <div className="config-field">
        
                                        <label>
                                            Lề trái
                                        </label>
        
                                        <div className="input-group">
        
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.5"
                                                className="form-control"
                                                value={
                                                    labelConfig.marginLeft
                                                }
                                                onChange={(e) =>
                                                    updateLabelConfig(
                                                        "marginLeft",
                                                        Number(
                                                            e.target.value
                                                        ) || 0
                                                    )
                                                }
                                            />
        
                                            <span className="input-group-text">
                                                mm
                                            </span>
        
                                        </div>
        
                                    </div>
        
        
        
                                    {/* MARGIN TOP */}
        
                                    <div className="config-field">
        
                                        <label>
                                            Lề trên
                                        </label>
        
                                        <div className="input-group">
        
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.5"
                                                className="form-control"
                                                value={
                                                    labelConfig.marginTop
                                                }
                                                onChange={(e) =>
                                                    updateLabelConfig(
                                                        "marginTop",
                                                        Number(
                                                            e.target.value
                                                        ) || 0
                                                    )
                                                }
                                            />
        
                                            <span className="input-group-text">
                                                mm
                                            </span>
        
                                        </div>
        
                                    </div>
        
        
                                </div>
        
                            </div>
    );
}

export default LabelPrintConfig;