import MobileCardList from "../../../common/MobileCardList";
import ProductCard from "./ProductCard";
import Pagination from "../../../common/Pagination";

function ProductsMobileList({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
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
            pagination={
                <Pagination
                    page={page}
                    pageSize={pageSize}
                    total={total}
                    onPageChange={onPageChange}
                    onPageSizeChange={onPageSizeChange}
                />
            }
        />
    );
}

export default ProductsMobileList;