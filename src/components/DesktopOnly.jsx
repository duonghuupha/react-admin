import useDevice from "../utils/useDevice";
function DesktopOnly({ children }) {
    const { isMobile } = useDevice();
    if (isMobile) {
        return (
            <div className="import-block-mobile">
                <div className="mobile-warning">
                    <h5>Không hỗ trợ trên thiết bị di động</h5>
                    <p>
                        Vui lòng sử dụng máy tính để thao tác chức năng này.
                    </p>
                </div>
            </div>
        );
    }
    return children;
}
export default DesktopOnly;