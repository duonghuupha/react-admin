import { useEffect } from "react";

function DataTable({
    columns = [],
    data = [],
    loading = false,
    renderRow,
    pagination
}){
    return (
        <div className="data-table-wrapper">
            <table className="data-table header-table">
                <colgroup>
                    {columns.map(col => (
                        <col key={col.key} style={{ width: col.width }} />
                    ))}
                </colgroup>
                <thead>
                    <tr>
                        {columns.map(col => (
                            <th 
                                key={col.key}
                                style={{width: col.width}}
                                className="text-center"
                            >
                                {col.title}
                            </th>
                        ))}
                    </tr>
                </thead>
            </table>
            
            <div className="data-table-body">
                <table className="data-table body-table">
                    <colgroup>
                        {columns.map(col => (
                            <col key={col.key} style={{ width: col.width }} />
                        ))}
                    </colgroup>
                    <tbody>
                        {loading && (
                            <tr>
                                <td colSpan={columns.length} className="table-loading">
                                    Đang tải dữ liệu ...
                                </td>
                            </tr>
                        )}

                        {!loading && data.length === 0 && (
                            <tr>
                                <td colSpan={columns.length} className="table-empty">
                                    Không có dữ liệu
                                </td>
                            </tr>
                        )}

                        {!loading && data.map((item, index) => (
                            <tr key={item.id || index}>
                                {renderRow(item, index)}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {pagination && (
                <div className="data-table-pagination">
                    {pagination}
                </div>
            )}
        </div>
    );
}

export default DataTable;