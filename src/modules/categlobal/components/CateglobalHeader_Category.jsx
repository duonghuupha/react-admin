function CateglobalHeader_Category ({onCreate}){
    return(
        <div className="module-header">
            <div className="module-actions">
                <button className="btn-primary" onClick={onCreate}>
                    Thêm mới loại sản phẩm
                </button>
            </div>
        </div>
    );
}

export default CateglobalHeader_Category;