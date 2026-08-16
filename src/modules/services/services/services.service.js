import axios from "../../../api/axios";

/**
 * Lấy danh sách dịch vụ
 * @param {Object} params - Tham số truy vấn
 * @returns {Promise<Object>} - Dữ liệu dịch vụ
 */
export const getServicesApi = async (params) => {
    try{
        const res = await axios.get("/services", { params });

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được danh sách dịch vụ");
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách dịch vụ";
        throw new Error(message);
    }
};

/**
 * Thêm dịch vụ mới
 * @param {*} data 
 * @returns 
 */
export const createServicesApi = async (data) => {
    try{
        const res = await axios.post("/services", data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể tạo dịch vụ");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể tạo dịch vụ";
        throw new Error(message);
    }
};

/**
 * Cập nhật dịch vụ
 * @param {*} id 
 * @param {*} data 
 * @returns 
 */
export const updateServicesApi = async (id, data) => {
    try{
        const res = await axios.put(`/services/${id}`, data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể cập nhật dịch vụ");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể cập nhật dịch vụ";
        throw new Error(message);
    }
};

/**
 * Xóa dịch vụ
 * @param {*} id 
 * @returns 
 */
export const deleteServicesApi = async (id) => {
    try{
        const res = await axios.delete(`/services/${id}`);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể xóa dịch vụ");
        }      
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể xóa dịch vụ";
        throw new Error(message);
    }
};

