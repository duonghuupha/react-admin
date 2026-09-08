import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function ProductsTable({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "code", title: "Mã sản phẩm", width: "15%"},
        {key: "title", title: "Tên sản phẩm", width: "20%"},
        {key: "donvitinh", title: "ĐVT", width: "10%"},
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
                    <td>{item.name}</td>
                    <td className="text-center">{item.unit_name}</td>
                    <td className="text-center">{item.category_name}</td>
                    <td className="text-right">{item.import_price.toLocaleString('vi-VN')}</td>
                    <td className="text-right">{item.sell_price.toLocaleString('vi-VN')}</td>
                    <td className="text-center">{item.stock >= 0 ? item.stock : <span style={{ color: 'red' }}>Hết hàng</span>}</td>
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

export default ProductsTable;
