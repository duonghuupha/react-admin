import SellersProductsTable from "./SellersProductsTable";

function SellersProduct({products, onRemove, onUpdateQty, onUpdatePrice, onUpdateDiscount}){
    return (
        <>
            {/*Desktop view*/}
            <div className="d-none d-md-block">
                <SellersProductsTable products={products} onRemove={onRemove} onUpdateQty={onUpdateQty} onUpdatePrice={onUpdatePrice} onUpdateDiscount={onUpdateDiscount}/>
            </div>
        </>
    );
}

export default SellersProduct;