import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

const formatMoney = (value) => {
    const amount = Number(value);
    return Number.isFinite(amount) ? amount.toLocaleString("vi-VN") : "0";
};

const formatDate = (value) => {
    if (!value) return "—";
    const parts = String(value).slice(0, 10).split("-");
    return parts.length === 3
        ? `${parts[2]}-${parts[1]}-${parts[0]}`
        : value;
};

function ReportSellerTable({ data = [], loading, page, pageSize, total, onPageChange, onPageSizeChange, onViewDetail }) {
    const columns = [
        { key: "_index", title: "#", width: "5%" },
        { key: "report_date", title: "Ngày bán", width: "15%" },
        { key: "invoice_count", title: "Số hóa đơn", width: "12%" },
        { key: "total_amount", title: "Tổng tiền hàng", width: "20%" },
        { key: "discount_amount", title: "Tổng giảm giá", width: "16%" },
        { key: "final_amount", title: "Doanh thu sau giảm", width: "20%" },
    ];

    return (
        <DataTable
            columns={columns}
            data={data}
            loading={loading}
            renderRow={(item, index) => (
                <>
                    <td className="text-center">{(page - 1) * pageSize + index + 1}</td>
                    <td className="text-center">
                        <span className="customer-code-link" onClick={() => onViewDetail(item)}>
                            {formatDate(item.report_date)}
                        </span>
                        
                    </td>
                    <td className="text-center">{item.invoice_count ?? "—"}</td>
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