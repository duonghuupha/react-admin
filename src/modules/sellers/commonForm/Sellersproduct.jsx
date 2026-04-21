import SellersProductsTable from "./SellersProductsTable";

function SellersProduct({products, onRemove, onUpdateQty, onUpdatePrice}){
    return (
        <>
            {/*Desktop view*/}
            <div className="d-none d-md-block">
                <SellersProductsTable products={products} onRemove={onRemove} onUpdateQty={onUpdateQty} onUpdatePrice={onUpdatePrice}/>
            </div>
        </>
    );
}

export default SellersProduct;