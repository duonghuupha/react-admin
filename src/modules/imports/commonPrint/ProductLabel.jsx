function ProductLabel({
    product,
    formatMoney,
    config,
}) {

    const barcodeRef = useRef(null);


    /* =====================================================
       CREATE BARCODE
       ===================================================== */

    useEffect(() => {

        if (
            !barcodeRef.current ||
            !product?.barcode
        ) {
            return;
        }


        try {

            const barcodeValue =
                String(
                    product.barcode
                );


            const barcodeFormat =
                /^\d{13}$/.test(
                    barcodeValue
                )
                    ? "EAN13"
                    : "CODE128";


            JsBarcode(
                barcodeRef.current,
                barcodeValue,
                {
                    format: barcodeFormat,

                    width: 1,

                    height: 24,

                    displayValue: true,

                    fontSize: 7,

                    fontOptions: "normal",

                    textMargin: 1,

                    margin: 0,

                    background: "#ffffff",

                    lineColor: "#000000",
                }
            );


        } catch (error) {

            console.error(
                "Không thể tạo barcode:",
                error
            );

        }

    }, [
        product?.barcode
    ]);


    return (

        <div
            className="product-label"
            style={{
                width:
                    `${config.width}mm`,

                height:
                    `${config.height}mm`,
            }}
        >


            {/* TÊN SẢN PHẨM */}

            <div className="product-label-name">

                {product.name}

            </div>



            {/* BARCODE */}

            <div className="product-label-barcode">

                <svg
                    ref={barcodeRef}
                />

            </div>



            {/* GIÁ */}

            <div className="product-label-price">

                {formatMoney(
                    product.price
                )}

                {" "}đ

            </div>


        </div>

    );
}