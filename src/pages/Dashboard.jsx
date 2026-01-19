function Dashboard(){
    return (
        <>
            <div className="breadcrumb-fixed">Breadcrumb</div>

            <div className="content-body">
                {Array.from({ length: 50 }).map((_, i) => (
                <p key={i}>Nội dung dòng {i + 1}</p>
                ))}
            </div>
        </>
    );
}

export default Dashboard;