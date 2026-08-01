import MobileCardList from "../../../common/MobileCardList";
import ReceiptsCard from "./ReceiptsCard";
import Pagination from "../../../common/Pagination";

function ReceiptsMobileList({data, loading, page, pageSize, total, onDetail, onPageChange, onPageSizeChange}){
    return (
        <MobileCardList
            data={data}
            loading={loading}
            renderItem = {(item, index) => (
                <ReceiptsCard
                    item={item}
                    index={index}
                    page={page}
                    pageSize={pageSize}
                    onDetail={onDetail}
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

export default ReceiptsMobileList;