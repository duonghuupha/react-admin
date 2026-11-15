import MobileCardList from "../../../common/MobileCardList";
import CustomerDetailCard from "./CustomerDetailCard";
import Pagination from "../../../common/Pagination";

function CustomerDetailMobileList({data, loading, page, pageSize, total, onPageChange, onPageSizeChange}){
    return (
        <MobileCardList
            data={data}
            loading={loading}
            renderItem={(item, index) => (
                <CustomerDetailCard
                    item={item}
                    index={index}
                    page={page}
                    pageSize={pageSize}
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

export default CustomerDetailMobileList;
