import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

import {formatDate} from "../../../utils/dateUtils";
import {formatMoney} from "../../../utils/settings";

function ReportReceiptTable({ data = [], loading, page, pageSize, total, onPageChange, onPageSizeChange, onViewDetail }) {
    const columns = [
        { key: "_index", title: "#", width: "5%" },
        { key: "report_date", title: "Ngày bán", width: "15%" },
        { key: "transaction_count", title: "Số giao dịch", width: "12%" },
        { key: "receipt_amount", title: "Tổng tiền phiếu thu", width: "20%" },
        { key: "seller_amount", title: "Tổng tiền thu bán hàng", width: "20%" },
        { key: "total_amount", title: "Tổng tiền thu trong ngày", width: "20%" }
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
                    <td className="text-center">{item.transaction_count ?? "—"}</td>
                    <td className="text-right">{formatMoney(item.receipt_amount)}</td>
                    <td className="text-right">{formatMoney(item.seller_amount)}</td>
                    <td className="text-right">{formatMoney(item.total_amount)}</td>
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

export default ReportReceiptTable;