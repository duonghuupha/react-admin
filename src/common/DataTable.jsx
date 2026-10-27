import { useEffect, useRef, useState } from "react";

function DataTable({columns = [], data = [], loading = false, renderRow, pagination}){
    const bodyRef = useRef(null);
    const [scrollbarWidth, setScrollbarWidth] = useState(0);

    useEffect(() => {
        const body = bodyRef.current;
        if(!body) return;

        const updateScrollbarWidth = () => {
            setScrollbarWidth(0, body.offsetWidth - body.clientWidth);
        };

        updateScrollbarWidth();
        const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateScrollbarWidth) : null;
        observer?.observe(body);
        window.addEventListener('resize', updateScrollbarWidth);
        return () => {
            observer?.disconnect();
            window.removeEventListener('resize', updateScrollbarWidth);
        };
    }, [data, loading]);

    return (
        <div className="data-table-wrapper">
            <table className="data-table header-table" style={{paddingRight: `${scrollbarWidth}px`}}>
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
            
            <div className="data-table-body" ref={bodyRef}>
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