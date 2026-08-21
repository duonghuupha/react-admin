import { useState, useMemo } from "react";

function ExaminationFormRight ({dataService = []}){
    const [selectedService, setSelectedService] = useState([]);
    const toggleService = (service) => {
        setSelectedService((prev) => {
            const exits = prev.some((item) => item.id === service.id);
            if(exits){
                return prev.filter((item) => item.id !== service.id);
            }
            return [...prev, service];
        });
    };

    const totalAmount = useMemo(() => {
        return selectedService.reduce((total, service) => {
            return total + Number(service.price || 0);
        }, 0);
    }, [selectedService]);

    return (
        <div className="examination-form-right">
            <div className="examination-service-header">
                Thủ thuật / Dịch vụ
            </div>
            <div className="examination-service-list">
                {dataService.map((service) => {
                    const selected = selectedService.some(
                        (item) => item.id === service.id
                    )
                    return (
                        <div key={service.id} className={`examination-service-item ${selected ? "selected" : ""}`}
                        onClick={() => toggleService(service)}>
                            <input 
                                type="checkbox"
                                className="examination-service-checkbox"
                                checked={selected}
                                onChange={(e) => {
                                    e.stopPropagation();
                                    toggleService(service);
                                }}
                                onClick={(e) => {
                                    e.stopPropagation();
                                }}
                            />
                            <span className="examination-service-name">
                                {service.name}
                            </span>
                            <span className="examination-service-price">
                                {service.price.toLocaleString('vi-VN')}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className="examination-service-summary">
                <div className="examination-service-summary-row">
                    <span className="examination-service-label">
                        Đã chọn
                    </span>
                    <span className="examination-service-summary-value">
                        {selectedService.length} dịch vụ
                    </span>
                </div>
                <div className="examination-service-total">
                    <span>Tổng tiền</span>
                    <span className="examination-service-total-value">
                        {totalAmount.toLocaleString('vi-VN')}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default ExaminationFormRight;