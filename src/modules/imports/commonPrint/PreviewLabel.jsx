function PreviewLabel () {
    return (
        <div className="import-label-right">
                            <div className="import-label-preview-panel">
                                <div className="import-label-section-header">
                                    <div>
        
                                        <h5>
                                            Xem trước tem
                                        </h5>
        
                                        <span>
        
                                            {labelConfig.width}
                                            {" × "}
                                            {labelConfig.height}
                                            {" mm"}
        
                                            {" • "}
        
                                            Gap {labelConfig.gap} mm
        
                                        </span>
        
                                    </div>
        
                                </div>
        
        
        
                                <div
                                    className="import-label-preview-area"
                                    style={{
                                        paddingTop:
                                            `${Math.max(
                                                16,
                                                labelConfig.marginTop * 3
                                            )}px`,
        
                                        paddingLeft:
                                            `${Math.max(
                                                16,
                                                labelConfig.marginLeft * 3
                                            )}px`,
                                    }}
                                >
        
        
                                    <div
                                        className="import-label-preview-list"
                                        style={{
                                            gap:
                                                `${Math.max(
                                                    10,
                                                    labelConfig.gap * 3
                                                )}px`,
                                        }}
                                    >
        
        
                                        {products.map(
                                            item => (
        
                                                <div
                                                    key={item.id}
                                                    className="import-label-preview-item"
                                                >
        
                                                    <ProductLabel
                                                        product={item}
                                                        formatMoney={
                                                            formatMoney
                                                        }
                                                        config={
                                                            labelConfig
                                                        }
                                                    />
        
                                                </div>
        
                                            )
                                        )}
        
        
                                    </div>
        
        
                                </div>
        
                            </div>
        
        
                        </div>
    );
}

export default PreviewLabel;