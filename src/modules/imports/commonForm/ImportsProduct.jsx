import ImportsProductsTable from "./ImportsProductsTable";
import ImportsProductsMobile from "./ImportsProductsMobile";

function ImportsProduct({products, onRemove, onUpdateQty, onUpdatePrice}){
    return (
        <>
            {/*Desktop view*/}
            <div className="d-none d-md-block">
                <ImportsProductsTable products={products} onRemove={onRemove} onUpdateQty={onUpdateQty} onUpdatePrice={onUpdatePrice}/>
            </div>
            {/*Mobile view*/}
            <div className="d-md-none">
                <ImportsProductsMobile products={products} onRemove={onRemove} onUpdateQty={onUpdateQty} onUpdatePrice={onUpdatePrice}/>
            </div>
        </>
    );
}

export default ImportsProduct;