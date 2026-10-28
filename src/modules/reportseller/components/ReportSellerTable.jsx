import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

const formatMoney = (value) => {
    const amount = Number(value);
    return Number.isFinite(amount) ? amount.toLocaleString("vi-VN") : "0";
};

function ReportSellerTable({ data = [], loading, page, pageSize, total, onPageChange, onPageSizeChange }) {
    const columns = [
        { key: "_index", title: "#", width: "5%" },
        { key: "code", title: "Mã hóa đơn", width: "15%" },
        { key: "created_at", title: "Thời gian", width: "12%" },
        { key: "customer_name", title: "Khách hàng", width: "20%" },
        { key: "total_amount", title: "Tổng tiền hàng", width: "16%" },
        { key: "discount_amount", title: "Giảm giá", width: "12%" },
        { key: "final_amount", title: "Tổng tiền sau giảm", width: "20%" },
    ];

    return (
        <DataTable
            columns={columns}
            data={data}
            loading={loading}
            renderRow={(item, index) => (
                <>
                    <td className="text-center">{(page - 1) * pageSize + index + 1}</td>
                    <td className="text-center">{item.code ?? "—"}</td>
                    <td className="text-center">{item.created_at ?? "—"}</td>
                    <td>{item.customer_name ?? "—"}</td>
                    <td className="text-right">{formatMoney(item.total_amount)}</td>
                    <td className="text-right">{formatMoney(item.discount_amount)}</td>
                    <td className="text-right">{formatMoney(item.final_amount)}</td>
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

export default ReportSellerTable;