function PetbreedsHeader({keyword, onSearch, onCreate}){
    return(
        <div className="module-header">
            <h2 className="module-title">Danh sách giong thu cung</h2>
            <div className="module-actions">
                <input
                    type="text"
                    placeholder="Tìm kiếm giong thu cung..."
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