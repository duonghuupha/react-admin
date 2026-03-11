import ImportsProductsTable from "./ImportsProductsTable";
import ImportsProductsMobile from "./ImportsProductsMobile";

function ImportsProduct({products, onRemove}){
    return (
        <>
            {/*Desktop view*/}
            <div className="d-none d-md-block">
                <ImportsProductsTable products={products} onRemove={onRemove} />
            </div>
            {/*Mobile view*/}
            <div className="d-md-none">
                <ImportsProductsMobile products={products} onRemove={onRemove} />
            </div>
        </>
    );
}

export default ImportsProduct;