import MobileCardList from "../../../common/MobileCardList";
import ExpensesCard from "./ExpensesCard";
import Pagination from "../../../common/Pagination";

function ExpensesMobileList({data, loading, page, pageSize, total, onDetail, onPageChange, onPageSizeChange}){
    return (
        <MobileCardList
            data={data}
            loading={loading}
            renderItem = {(item, index) => (
                <ExpensesCard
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

export default ExpensesMobileList;