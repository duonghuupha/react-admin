import DataTable from "../../../common/DataTable";
import Pagination from "../../../common/Pagination";

function ProductsTable({data, loading, page, pageSize, total, onEdit, onDelete, onPageChange, onPageSizeChange}){
    const productColumns = [
        {key: "_index", title: "#", width: "5%"},
        {key: "name", title: "Tên sản phẩm", width: "30%"},
        {key: "price", title: "Giá", width: "15%"},
        {key: "stock", title: "Tồn kho", width: "15%"},
        {key: "status", title: "Trạng thái", width: "20%"},
        {key: "action", title: "Thao tác", width: "20%"}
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
                    <td>{item.title_product}</td>
                    <td className="text-right">{item.price_product.toLocaleString()}</td>
                    <td className="text-center">{item.stock_product}</td>
                    <td className="text-center">{item.status_product}</td>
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
