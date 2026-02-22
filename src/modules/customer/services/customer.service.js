import axios from "../../../api/axios";

/**
 * Lấy danh sách khách hàng
 * @param {Object} params - Tham số truy vấn
 * @returns {Promise<Object>} - Dữ liệu khách hàng
 */
export const getCustomerApi = async (params) => {
    try{
        const res = await axios.get("/customer", { params });

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được danh sách khách hàng");
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách khách hàng";
        throw new Error(message);
    }
};

/**
 * Thêm khách hàng mới
 * @param {*} data 
 * @returns 
 */
export const createCustomerApi = async (data) => {
    try{
        const res = await axios.post("/customer", data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể thêm mới khách hàng");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể thêm mới khách hàng";
        throw new Error(message);
    }
};

/**
 * Cập nhật khách hàng
 * @param {*} id 
 * @param {*} data 
 * @returns 
 */
export const updateCustomerApi = async (id, data) => {
    try{
        const res = await axios.put(`/customer/${id}`, data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể cập nhật thông tin khách hàng");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể cập nhật thông tin khách hàng";
        throw new Error(message);
    }
};

/**
 * Xóa khách hàng
 * @param {*} id 
 * @returns 
 */
export const deleteCustomerApi = async (id) => {
    try{
        const res = await axios.delete(`/customer/${id}`);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể xóa khách hàng");
        }      
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể xóa thông tin khách hàng";
        throw new Error(message);
    }
};