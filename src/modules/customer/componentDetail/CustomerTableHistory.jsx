import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function CustomerTableHistory({data, loading, page, pageSize, total, onPageChange, onPageSizeChange}){
    const customerTableHistory = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Số hóa đơn", width: "15%"},
        {key: "date_seller", title: "Ngày mua", width: "15%"},
        {key: "totalAmount", title: "Tổng tiền", width: "15%"},
        {key: "status", title: "Thanh toán", width: "15%"}
    ];

    return (
        <DataTable
            columns={customerTableHistory}
            data={data}
            loading={loading}
            renderRow={(item, index) => (
                <>
                    <td className="text-center">
                        {(page - 1) * pageSize + index + 1}
                    </td>
                    <td className="text-center">
                        <span className="customer-code-link">
                            {item.code}
                        </span>
                    </td>
                    <td className="text-center">{item.created_at}</td>
                    <td className="text-right">{item.final_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-center">{(item.status === 'completed') ? 'Đã thanh toán' : 'Chưa thanh toán'}</td>
                </>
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

export default CustomerTableHistory