import MobileCardList from "../../../common/MobileCardList";
import CustomerCard from "./CustomerCard";
import Pagination from "../../../common/Pagination";

function CustomerMobileList({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
    return (
        <MobileCardList
            data={data}
            loading={loading}
            renderItem={(item, index) => (
                <CustomerCard
                    item={item}
                    index={index}
                    page={page}
                    pageSize={pageSize}
                    onEdit={onEdit}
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

export default CustomerMobileList;
