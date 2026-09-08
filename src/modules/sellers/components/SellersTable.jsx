import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";
import {highlight} from "../../../utils/sellers/highlight";

function SellersTable({data, loading, page, pageSize, total, keyword, onDetail, onDelete, onPageChange, onPageSizeChange}){
    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã hóa đơn", width: "15%"},
        {key: "created_at", title: "Thời gian", width: "10%"},
        {key: "customer_name", title: "Khách hàng", width: "20%"},
        {key: "total_amount", title: "Tổng tiền hàng", width: "10%"},
        {key: "discount_amount", title: "Giảm giá", width: "10%"},
        {key: "final_amount", title: "Tổng tiền sau giảm", width: "10%"},
        {key: "action", title: "Thao tác", width: "10%"}
    ];

    const handlePrintBill = (id) => {
        const printWindow = window.open("", "_blank");

        if (!printWindow) {
            alert("Trình duyệt đang chặn cửa sổ bật lên. Vui lòng cho phép popup.");
            return;
        }

        printWindow.location.href = `/sellers/print-bill/${id}`;
    }

    return (
        <DataTable
            columns={productColumns}
            data={data}
            loading={loading}
            renderRow={(item, index) =>(
                <>
                    <td className="text-center">
                        {(page - 1) * pageSize + index + 1}
                    </td>
                    <td className="text-center">
                        <span className="customer-code-link" onClick={() => onDetail(item)}>
                            {highlight(item.code, keyword.code)}
                        </span>
                    </td>
                    <td className="text-center">{item.created_at}</td>
                    <td>
                        {highlight(item.customer_name, keyword.customer)}<br/>
                        <small style={{"color": "gray"}}>{highlight(item.customer_phone, keyword.customer)} - {item.customer_address}</small>
                    </td>
                    <td className="text-right">{item.total_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.discount_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.final_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-center">
                        <button className="btn btn-sm btn-primary" onClick={() => handlePrintBill(item.id)} title="IN HÓA ĐƠN">
                            <i className="bi bi-printer"></i> In
                        </button>
                        &nbsp;
                        <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)} title="Xóa">
                            <i className="bi bi-trash"></i> Hủy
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

export default SellersTable;
