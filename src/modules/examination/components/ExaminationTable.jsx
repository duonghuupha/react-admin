import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function ExaminationTable({data, loading, page, pageSize, total, keyword, onDetail, onPageChange, onPageSizeChange}){
    const examinationColums = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã phiếu khám", width: "15%"},
        {key: "visit_date", title: "Ngày khám", width: "10%"},
        {key: "customer_name", title: "Khách hàng", width: "20%"},
        {key: "pet_name", title: "Thú cưng", width: "10%"},
        {key: "status", title: "Trạng thái", width: "10%"},
        {key: "action", title: "Thao tác", width: "10%"}
    ];
    return (
        <DataTable
            columns={examinationColums}
            data={data}
            loadding={loading}
            renderRow={(item, index) => (
                <>
                    <td className="text-center">
                        {(page - 1) * pageSize + index + 1}
                    </td>
                    <td className="text-center">{highlight(item.code, keyword.code)}</td>
                    <td className="text-center">{item.visit_date}</td>
                    <td>
                        {highlight(item.customer_name, keyword.customer)}<br/>
                        <small style={{"color": "gray"}}>{highlight(item.customer_phone, keyword.customer)} - {item.customer_address}</small>
                    </td>
                    <td className="text-right">{item.pet_name}</td>
                    <td className="text-right">{item.status}</td>
                    <td className="text-center">
                        <button className="btn btn-sm btn-success" onClick={() => onDetail(item)}>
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

export default ExaminationTable;