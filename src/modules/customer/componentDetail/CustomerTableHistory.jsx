import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

import {formatDateTime} from "../../../utils/dateUtils";
import TransactionPreview from "./TransactionPreview";

function CustomerTableHistory({data, loading, page, pageSize, total, onPageChange, onPageSizeChange}){
    const customerTableHistory = [
        {key: "_index", title: "#", width: "5%"},
        {key: "created_at", title: "Ngày giao dịch", width: "15%"},
        {key: "transaction_type", title: "Loại giao dịch", width: "15%"},
        {key: "code", title: "Mã giao dịch", width: "15%"},
        {key: "incurred_amount", title: "Phát sinh", width: "15%"},
        {key: "paid_amount", title: "Thanh toán", width: "15%"}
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
                    <td className="text-center">{formatDateTime(item.created_at)}</td>
                    <td className="text-center">{(item.transaction_type === 'seller') ? 'Bán hàng' : 'Thu tiền'}</td>
                    <td className="text-center">
                        <TransactionPreview transaction={item} />
                    </td>
                    <td className="text-right">{item.incurred_amount.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.paid_amount.toLocaleString('vi-VN')}</td>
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