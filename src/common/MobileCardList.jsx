function MobileCardList({data = [], loading, renderItem}){
    return (
        <div className="mobile-card-list">
            {loading && (
                <div className="mobile-loading">
                    Đang tải dữ liệu...
                </div>
            )}

            {!loading && data.length === 0 && (
                <div className="mobile-empty">
                    Không có dữ liệu
                </div>
            )}

            {!loading && data.map((item, index) => (
                <div key={item.id || index} className="mobile-card-item">
                    {renderItem(item, index)}
                </div>
            ))}
        </div>
    );
}

export default MobileCardList;