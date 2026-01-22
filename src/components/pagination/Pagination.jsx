import "./pagination.css";

export default function Pagination({
    page,
    pageSize,
    total,
    onPageChange,
    onPageSizeChange,
}) {
    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, total);

    function handlePageInput(e) {
        let value = Number(e.target.value);
        if (isNaN(value)) return;

        if (value < 1) value = 1;
        if (value > totalPages) value = totalPages;

        onPageChange(value);
    }

    function handlePageSizeChange(e) {
        onPageSizeChange(Number(e.target.value));
    }

    return (
        <div className="pagination-bar">
            <div className="pagination-left">
                <select
                    value={pageSize}
                    onChange={(e) => onPageSizeChange(Number(e.target.value))}
                >
                    {[10, 20, 50, 100].map((s) => (
                        <option key={s} value={s}>
                            {s}
                        </option>
                    ))}
                </select>
            </div>

            <div className="pagination-center">
                Trang&nbsp;
                <input
                    type="number"
                    min={1}
                    max={totalPages}
                    value={page}
                    onChange={handlePageInput}
                />
                &nbsp;/ {totalPages}
            </div>

            <div className="pagination-right">
                Hiển thị {from} – {to} / {total}
            </div>
        </div>
    );
}
