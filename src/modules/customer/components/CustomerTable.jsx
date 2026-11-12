import { useNavigate } from "react-router-dom";
import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function CustomerTable({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
    const navigate = useNavigate();
    const customnerColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã khách hành", width: "10%"},
        {key: "name", title: "Tên khách hàng", width: "30%"},
        {key: "phone", title: "Điện thoại", width: "15%"},
        {key: "address", title: "Địa chỉ", width: "15%"},
        {key: "debt_total", title: "Tổng nợ", width: "10%"},
        {key: "points", title: "Điểm", width: "5%"},
        {key: "action", title: "Thao tác", width: "10%"}
    ]

    return (
        <DataTable
            columns={customnerColumns}
            data={data}
            loading={loading}
            renderRow={(item, index) => (
                <>
                    <td className="text-center">
                        {(page - 1) * pageSize + index + 1}
                    </td>
                    <td className="text-center">
                        <span className="customer-code-link" onClick={() => navigate(`/customer/detail/${item.id}`)}>
                            {item.code}
                        </span>
                    </td>
                    <td>{item.name}</td>
                    <td className="text-center">{item.phone}</td>
                    <td>{item.address}</td>
                    <td className="text-right">{(item.seller_amount - item.receipt_amount)?.toLocaleString('vi-VN')}</td>
                    <td className="text-center">{item.points}</td>
                    <td className="text-center">
                        <button className="btn btn-sm btn-success" onClick={() => onEdit(item)}>
                            Sửa
                        </button>
                        &nbsp;
                        <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>
                            Xóa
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
    )
}

export default CustomerTable;