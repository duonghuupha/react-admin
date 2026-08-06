import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function ExpensesTable({data, loading, page, pageSize, total, keyword, onDetail, onDelete, onPageChange, onPageSizeChange}){
    const expensesColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã phiếu chi", width: "15%"},
        {key: "date_expense", title: "Thời gian", width: "10%"},
        {key: "supplier_name", title: "Nhà cung cấp", width: "20%"},
        {key: "total_amount", title: "Tổng tiền", width: "10%"},
        {key: "create_at", title: "Cập nhật lần cuối", width: "10%"},
        {key: "action", title: "Thao tác", width: "10%"}
    ]
    return (
        <DataTable
            columns={expensesColumns}
            data={data}
            loading={loading}
            renderRow={(item, index) =>(
                <>
                    <td className="text-center">
                        {(page - 1) * pageSize + index + 1}
                    </td>
                    <td className="text-center">{item.code}</td>
                    <td className="text-center">{item.date_expense}</td>
                    <td>
                        {item.supplier_name}<br/>
                        <small style={{"color": "gray"}}>{item.supplier_phone} - {item.supplier_address}</small>
                    </td>
                    <td className="text-right">{item.total_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-center">{item.created_at}</td>
                    <td className="text-center">
                        <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>
                            <i className="bi bi-trash"></i>
                            Hủy
                        </button>
                        &nbsp;
                        <button className="btn btn-sm btn-primary" onClick={() => onDetail(item)}>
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

export default ExpensesTable;