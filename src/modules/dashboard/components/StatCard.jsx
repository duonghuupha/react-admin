function StatCard({title, value, icon, color}){
    return (
        <div className={`stat-card ${color}`}>
            <div className="stat-icon">
                <i className={`bi ${icon}`}></i>
            </div>
            <div>
                <div className="stat-title">{title}</div>
                <div className="stat-value">{value}</div>
            </div>
        </div>
    );
}

export default StatCard;