import MobileCardList from "../../../common/MobileCardList";
import ProductCard from "./ProductCard";

function ProductsMobileList({data, loading, page, pageSize, onEdit}){
    return (
        <MobileCardList
            data={data}
            loading={loading}
            renderItem={(item, index) => (
                <ProductCard
                    item={item}
                    index={index}
                    page={page}
                    pageSize={pageSize}
                    onEdit={onEdit}
                />
            )}
        />
    );
}

export default ProductsMobileList;