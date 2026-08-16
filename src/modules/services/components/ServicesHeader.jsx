function ServicesHeader({keyword, onSearch, onCreate}){
    return(
        <div className="module-header">
            <h2 className="module-title">Danh sách dịch vụ</h2>
            <div className="module-actions">
                <input
                    type="text"
                    placeholder="Tìm kiếm dịch vụ..."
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

export default ServicesHeader;