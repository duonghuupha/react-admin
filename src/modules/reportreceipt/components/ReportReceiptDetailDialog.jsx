import Modal from "../../../common/Modal";
import ReportReceiptDetailTable from "./ReportReceiptDetailTable";

import {formatDate} from "../../../utils/dateUtils";
import {formatMoney} from "../../../utils/settings";

function ReportReceiptDetailDialog ({open, data, loading, page, pageSize, total, onPageChange, onPageSizeChange, onClose, header = {}}){
    return (
        <Modal
            open={open}
            title={`CHI TIẾT HÓA ĐƠN BÁN HÀNG NGÀY :: ${formatDate(header.report_date) ?? ""}`}
            onClose={onClose}
            footer={
                <>
                    <button className="btn btn-danger" onClick={onClose}>
                        <i className="bi bi-x-lg"></i> Đóng
                    </button>
                </>
            }
            width="1000px"
            height="75vh"
            bodyClassName="report-seller-detail-modal-body"
        >
            <div className="report-seller-detail-content">
                <div className="row mb-3 report-seller-detail-summary">
                    <div className="col-md-4 mb-2">
                        <div className="card report-summary-card report-summary-invoice h-100">
                            <div className="card-body">
                                <div className="report-summary-icon">
                                    <i className="bi bi-receipt"></i>
                                </div>

                                <div className="report-summary-info">
                                    <div className="report-summary-label">
                                        Tổng hóa đơn
                                    </div>
                                    <div className="report-summary-value">
                                        {Number(header.invoice_count ?? 0).toLocaleString("vi-VN")}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Tổng giảm giá */}
                    <div className="col-md-4 mb-2">
                        <div className="card report-summary-card report-summary-discount h-100">
                            <div className="card-body">
                                <div className="report-summary-icon">
                                    <i className="bi bi-tag"></i>
                                </div>
                                <div className="report-summary-info">
                                    <div className="report-summary-label">
                                        Tổng giảm giá
                                    </div>
                                    <div className="report-summary-value">
                                        {formatMoney(header.discount_amount)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Doanh thu sau giảm */}
                    <div className="col-md-4 mb-2">
                        <div className="card report-summary-card report-summary-revenue h-100">
                            <div className="card-body">
                                <div className="report-summary-icon">
                                    <i className="bi bi-wallet2"></i>
                                </div>
                                <div className="report-summary-info">
                                    <div className="report-summary-label">
                                        Doanh thu sau giảm
                                    </div>
                                    <div className="report-summary-value">
                                        {formatMoney(header.final_amount)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="module-page report-receipt-detail-page">
                    <div className="module-table desktop-only report-receipt-detail-table-area">
                        <ReportReceiptDetailTable
                            data={data}
                            loading={loading}
                            page={page}
                            pageSize={pageSize}
                            total={total}
                            onPageChange={onPageChange}
                            onPageSizeChange={onPageSizeChange}
                        /> 
                    </div>
                </div>
            </div>
        </Modal>
     );
}

export default ReportReceiptDetailDialog;