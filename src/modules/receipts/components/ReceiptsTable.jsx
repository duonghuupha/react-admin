import DataTable from 'react-data-table-component';
import Pagination from "../../../common/Pagination";

function ReceiptsTable({data, loading, page, pageSize, total, keyword, onDetail, onPageChange, onPageSizeChange}){
    const receiptsColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã phiếu thu", width: "15%"},
        {key: "date_receipt", title: "Thời gian", width: "10%"},
        {key: "customer_name", title: "Khách hàng", width: "20%"},
        {key: "total_amount", title: "Tổng tiền hàng", width: "10%"},
        {key: "discount_amount", title: "Giảm giá", width: "10%"},
        {key: "final_amount", title: "Tổng tiền sau giảm", width: "10%"},
        {key: "create_at", title: "Cập nhật lần cuối", width: "10%"},
        {key: "action", title: "Thao tác", width: "10%"}
    ]
    return (
        <DataTable
            columns={receiptsColumns}
            data={data}
            loading={loading}
            renderRow={(item, index) =>(
                <>
                    <td className="text-center">
                        {(page - 1) * pageSize + index + 1}
                    </td>
                    <td className="text-center">{item.code}</td>
                    <td className="text-center">{item.date_receipt}</td>
                    <td>
                        {item.customer_name}<br/>
                        <small style={{"color": "gray"}}>{item.customer_phone} - {item.customer_address}</small>
                    </td>
                    <td className="text-right">{item.total_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.discount_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.final_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-center">{item.create_at}</td>
                    <td className="text-center">
                        <button className="btn btn-sm btn-success" onClick={() => onDetail(item)}>
                            <i className="bi bi-search"></i>
                            Chi tiết
                        </button>
                    </td>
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

export default ReceiptsTable;