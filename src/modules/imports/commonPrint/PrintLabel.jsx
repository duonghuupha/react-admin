function PrintLabel () {
    return (
        <div
                        className="print-label-area"
                        style={{
                            paddingTop:
                                `${labelConfig.marginTop}mm`,
        
                            paddingLeft:
                                `${labelConfig.marginLeft}mm`,
        
                            columnGap:
                                `${labelConfig.gap}mm`,
        
                            rowGap:
                                `${labelConfig.gap}mm`,
                        }}
                    >
        
        
                        {products.map(item => {
        
                            const quantity =
                                Number(
                                    item.labelQuantity
                                ) || 0;
        
        
                            return Array.from({
                                length: quantity
                            }).map(
                                (_, index) => (
        
                                    <ProductLabel
                                        key={`${item.id}-${index}`}
                                        product={item}
                                        formatMoney={
                                            formatMoney
                                        }
                                        config={
                                            labelConfig
                                        }
                                    />
        
                                )
                            );
        
                        })}
        
        
                    </div>
    );
}

export default PrintLabel;