function ImportsHeader({keyword, onSearch, onCreate}){
    return(
        <div className="module-header">
            <h2 className="module-title">Danh sách phiếu nhập kho</h2>
            <div className="module-actions">
                <input
                    type="text"
                    placeholder="Tìm kiếm nhập kho..."
                    value={keyword}
                    onChange={(e) => onSearch(e.target.value)}
                />
                <button className="btn-primary" onClick={onCreate}>
                    Thêm mới
                </button>
            </div>
        </div>
    );
}

export default ImportsHeader;