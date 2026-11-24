import Modal from "../../../common/Modal";
import useReportSeller from "../hooks/usereportseller";
import ReportSellerDetailTable from "./ReportSellerDetailTable";

import {formatDate} from "../../../utils/dateUtils";
import {formatMoney} from "../../../utils/settings";

function ReportSellerDetailDialog ({open, onClose, header = {}}){
    const {reportSellerDetail, detailLoading, detailPage, detailPageSize, detailTotal, setDetailPage, setDetailPageSize, setDetailTotal, setSelectedReportDate, } = useReportSeller();
    console.log(reportSellerDetail); 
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
            bodyClassName="no-scroll"
        >
            <div className="row mb-3">
                <div className="col-md-4 mb-2">
                    <div className="card h-100">
                        <div className="card-body py-3">
                            <div className="text-muted small">
                                Số hóa đơn
                            </div>
                            <h5 className="mb-0 mt-1">
                                {Number(header.invoice_count ?? 0).toLocaleString("vi-VN")}
                            </h5>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-2">
                    <div className="card h-100">
                        <div className="card-body py-3">
                            <div className="text-muted small">
                                Tổng giảm giá
                            </div>
                            <h5 className="mb-0 mt-1">
                                {formatMoney(header.discount_amount)}
                            </h5>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-2">
                    <div className="card h-100">
                        <div className="card-body py-3">
                            <div className="text-muted small">
                                Doanh thu sau giảm
                            </div>
                            <h5 className="mb-0 mt-1 text-primary">
                                {formatMoney(header.final_amount)}
                            </h5>
                        </div>
                    </div>
                </div>
            </div>
            <div className="module-page">
                <div className="module-table desktop-only">
                    <ReportSellerDetailTable
                        data={reportSellerDetail}
                        loading={false}
                        page={detailPage}
                        pageSize={detailPageSize}
                        total={detailTotal}
                        onPageChange={setDetailPage}
                        onPageSizeChange={setDetailPageSize}
                    /> 
                </div>
            </div>
        </Modal>
     );
}

export default ReportSellerDetailDialog;