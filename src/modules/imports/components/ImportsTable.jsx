import { useNavigate } from "react-router-dom";

import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function ImportsTable({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange, onViewDetail}){
    const navigate = useNavigate();
    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã phiếu nhập", width: "15%"},
        {key: "supplier_name", title: "Nhà cung cấp", width: "20%"},
        {key: "created_at", title: "Ngày nhập", width: "10%"},
        {key: "total_amount", title: "Tổng tiền", width: "10%"},
        {key: "ghi_chu", title: "Ghi chú", width: "10%"},
        {key: "action", title: "Thao tác", width: "10%"}
    ]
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
                        <span className="customer-code-link" onClick={() => onViewDetail(item)}>
                            {item.code}
                        </span>
                    </td>
                    <td>{item.supplier_name}</td>
                    <td className="text-center">{item.created_at}</td>
                    <td className="text-right">{item.total_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-left">{item.ghi_chu}</td>
                    <td className="text-center">
                        <button className="btn btn-sm btn-primary" onClick={() => navigate(`/imports/print_label/${item.id}`)}>
                            <i className="bi bi-prints"></i>
                            In tem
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

export default ImportsTable;
