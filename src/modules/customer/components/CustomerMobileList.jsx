import MobileCardList from "../../../common/MobileCardList";
import CustomerCard from "./CustomerCard";

function CustomerMobileList({data, loading, page, pageSize, onEdit}){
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
                />
            )}
        />
    );
}

export default CustomerMobileList;
