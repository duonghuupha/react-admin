import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function ImportsTable({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã phiếu nhập", width: "15%"},
        {key: "title", title: "Ngày nhập", width: "20%"},
        {key: "donvitinh", title: "Đơn vị tính", width: "10%"},
        {key: "loaisanpham", title: "Loại sản phẩm", width: "10%"},
        {key: "imp_price", title: "Giá nhập", width: "10%"},
        {key: "exp_price", title: "Giá bán", width: "10%"},
        {key: "stock", title: "Tồn kho", width: "5%"},
        {key: "is_vacxin", title: "Vắc xin", width: "10%"},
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
                    <td className="text-center">{item.code}</td>
                    <td>{item.title}</td>
                    <td className="text-center">{item.donvitinh}</td>
                    <td className="text-center">{item.loaisanpham}</td>
                    <td className="text-right">{item.imp_price.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.exp_price.toLocaleString('vi-VN')}</td>
                    <td className="text-center">{item.stock >= 0 ? item.stock : ''}</td>
                    <td className="text-center">{item.is_vacxin ? "Có" : "Không"}</td>
                    <td className="text-center">
                        <button className="btn btn-sm btn-success" onClick={() => onEdit(item)}>
                            Sửa
                        </button>
                        &nbsp;
                        <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>
                            Xóa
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
