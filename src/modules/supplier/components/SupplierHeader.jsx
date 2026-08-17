function SupplierHeader({keyword, onSearch, onCreate}){
    return(
        <div className="module-header">
            <h2 className="module-title">Danh sách nhà cung cấp</h2>
            <div className="module-actions">
                <input
                    type="text"
                    placeholder="Tìm kiếm nhà cung cấp ..."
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

export default SupplierHeader;