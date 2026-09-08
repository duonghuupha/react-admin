import MobileCardList from "../../../common/MobileCardList";
import SellersCard from "./SellersCard";
import Pagination from "../../../common/Pagination";

function SellersMobileList({data, loading, page, pageSize, total, onDetail, onDelete, onPageChange, onPageSizeChange}){
    return (
        <MobileCardList
            data={data}
            loading={loading}
            renderItem={(item, index) => (
                <SellersCard
                    item={item}
                    index={index}
                    page={page}
                    pageSize={pageSize}
                    onDetail={onDetail}
                    onDelete={onDelete}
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

export default SellersMobileList;