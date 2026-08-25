import { useMemo, useState } from "react";

function CustomerDetailRight() {

    const [keyword, setKeyword] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    // Demo data
    const purchaseHistory = [
        {
            id: 125,
            code: "BH000125",
            date: "25/08/2026",
            total: 450000,
            payment: "Đã thanh toán",
        },
        {
            id: 118,
            code: "BH000118",
            date: "20/08/2026",
            total: 280000,
            payment: "Đã thanh toán",
        },
        {
            id: 97,
            code: "BH000097",
            date: "15/08/2026",
            total: 720000,
            payment: "Đã thanh toán",
        },
        {
            id: 86,
            code: "BH000086",
            date: "10/08/2026",
            total: 350000,
            payment: "Đã thanh toán",
        },
        {
            id: 75,
            code: "BH000075",
            date: "05/08/2026",
            total: 180000,
            payment: "Đã thanh toán",
        },
    ];

    const filteredData = useMemo(() => {
        return purchaseHistory.filter(item => {
            const matchKeyword =
                !keyword ||
                item.code
                    .toLowerCase()
                    .includes(keyword.toLowerCase());

            return matchKeyword;
        });
    }, [keyword]);

    const formatMoney = (value) => {
        return new Intl.NumberFormat("vi-VN").format(value);
    };

    const handleSearch = () => {
        setCurrentPage(1);
    };

    return (
        <div className="customer-detail-right">

            <div className="customer-detail-card">

                {/* Header */}
                <div className="customer-detail-card-header">
                    <h5>Lịch sử mua hàng</h5>
                </div>

                {/* Body */}
                <div className="customer-detail-card-body">

                    {/* Filter */}
                    <div className="customer-purchase-filter">

                        <div className="customer-purchase-search">
                            <label>
                                Tìm kiếm
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={keyword}
                                placeholder="Mã phiếu bán..."
                                onChange={(e) => {
                                    setKeyword(e.target.value);
                                    setCurrentPage(1);
                                }}
                            />
                        </div>

                        <div className="customer-purchase-date">
                            <label>
                                Từ ngày
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={fromDate}
                                onChange={(e) => {
                                    setFromDate(e.target.value);
                                    setCurrentPage(1);
                                }}
                            />
                        </div>

                        <div className="customer-purchase-date">
                            <label>
                                Đến ngày
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={toDate}
                                onChange={(e) => {
                                    setToDate(e.target.value);
                                    setCurrentPage(1);
                                }}
                            />
                        </div>

                        <div className="customer-purchase-search-button">
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={handleSearch}
                            >
                                <i className="bi bi-search"></i>
                                <span>Tìm kiếm</span>
                            </button>
                        </div>

                    </div>


                    {/* Table */}
                    <div className="customer-purchase-table-wrapper">

                        <table className="table customer-purchase-table">

                            <thead>
                                <tr>
                                    <th style={{ width: "60px" }}>
                                        STT
                                    </th>

                                    <th>
                                        Số phiếu
                                    </th>

                                    <th>
                                        Ngày bán
                                    </th>

                                    <th className="text-end">
                                        Tổng tiền
                                    </th>

                                    <th>
                                        Thanh toán
                                    </th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredData.length > 0 ? (
                                    filteredData.map((item, index) => (
                                        <tr key={item.id}>

                                            <td>
                                                {index + 1}
                                            </td>

                                            <td>
                                                <span className="customer-purchase-code">
                                                    {item.code}
                                                </span>
                                            </td>

                                            <td>
                                                {item.date}
                                            </td>

                                            <td className="text-end">
                                                <strong>
                                                    {formatMoney(item.total)}
                                                </strong>
                                            </td>

                                            <td>
                                                <span className="customer-payment-success">
                                                    {item.payment}
                                                </span>
                                            </td>

                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="text-center customer-purchase-empty"
                                        >
                                            Không có dữ liệu
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>


                    {/* Footer */}
                    <div className="customer-purchase-footer">

                        <div className="customer-purchase-total">
                            Tổng số phiếu:{" "}
                            <strong>
                                {filteredData.length}
                            </strong>
                        </div>


                        <div className="customer-purchase-pagination">

                            <button
                                type="button"
                                className="btn btn-sm btn-outline-secondary"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    setCurrentPage(prev => prev - 1)
                                }
                            >
                                <i className="bi bi-chevron-left"></i>
                            </button>

                            <button
                                type="button"
                                className="btn btn-sm btn-primary"
                            >
                                {currentPage}
                            </button>

                            <button
                                type="button"
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() =>
                                    setCurrentPage(prev => prev + 1)
                                }
                            >
                                <i className="bi bi-chevron-right"></i>
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default CustomerDetailRight;