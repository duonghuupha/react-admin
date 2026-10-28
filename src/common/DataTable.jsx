import { useEffect, useLayoutEffect, useRef, useState } from "react";

function DataTable({
    columns = [],
    data = [],
    loading = false,
    renderRow,
    pagination
}) {
    const wrapperRef = useRef(null);
    const bodyRef = useRef(null);
    const [headerWidth, setHeaderWidth] = useState(null);

    // Header và body là hai bảng riêng, vì vậy header phải dùng đúng
    // chiều rộng khả dụng của vùng body (đã trừ scrollbar nếu có).
    useLayoutEffect(() => {
        const wrapper = wrapperRef.current;
        const body = bodyRef.current;
        if (!wrapper || !body) return undefined;

        let frameId = 0;
        const syncWidths = () => {
            cancelAnimationFrame(frameId);
            frameId = requestAnimationFrame(() => {
                const width = body.clientWidth;
                setHeaderWidth((current) => current === width ? current : width);
            });
        };

        syncWidths();
        const observer = typeof ResizeObserver !== "undefined"
            ? new ResizeObserver(syncWidths)
            : null;

        observer?.observe(wrapper);
        observer?.observe(body);
        window.addEventListener("resize", syncWidths);

        return () => {
            cancelAnimationFrame(frameId);
            observer?.disconnect();
            window.removeEventListener("resize", syncWidths);
        };
    }, []);

    // Khi thay đổi dữ liệu, trình duyệt có thể chuyển trạng thái có/không scrollbar.
    useEffect(() => {
        const body = bodyRef.current;
        if (!body) return;
        const width = body.clientWidth;
        setHeaderWidth((current) => current === width ? current : width);
    }, [data.length, loading, columns.length]);

    return (
        <div className="data-table-wrapper" ref={wrapperRef}>
            <div className="data-table-header">
                <table
                    className="data-table header-table"
                    style={headerWidth == null ? undefined : { width: `${headerWidth}px` }}
                >
                    <colgroup>
                        {columns.map((col) => (
                            <col key={col.key} style={{ width: col.width }} />
                        ))}
                    </colgroup>
                    <thead>
                        <tr>
                            {columns.map((col) => (
                                <th key={col.key} className="text-center">
                                    {col.title}
                                </th>
                            ))}
                        </tr>
                    </thead>
                </table>
            </div>

            <div className="data-table-body" ref={bodyRef}>
                <table className="data-table body-table">
                    <colgroup>
                        {columns.map((col) => (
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
                            <tr key={item.id ?? index}>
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