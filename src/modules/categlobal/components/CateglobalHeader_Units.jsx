function CateglobalHeader_Units ({onCreate}){
    return(
        <div className="module-header">
            <div className="module-actions">
                <button className="btn-primary" onClick={onCreate}>
                    Thêm mới đơn vị tính
                </button>
            </div>
        </div>
    );
}

export default CateglobalHeader_Units;