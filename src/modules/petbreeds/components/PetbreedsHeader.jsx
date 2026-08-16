function PetbreedsHeader({keyword, onSearch, onCreate}){
    return(
        <div className="module-header">
            <h2 className="module-title">Danh sách giống thú cưng</h2>
            <div className="module-actions">
                <input
                    type="text"
                    placeholder="Tìm kiếm giống thú cưng..."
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

export default PetbreedsHeader;