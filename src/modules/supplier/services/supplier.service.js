import axios from "../../../api/axios";

/**
 * Lấy danh sách nhà cung cấp
 * @param {Object} params - Tham số truy vấn
 * @returns {Promise<Object>} - Dữ liệu nhà cung cấp
 */
export const getSupplierApi = async (params) => {
    try{
        const res = await axios.get("/manufacturer", { params });

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được danh sách nhà cung cấp");
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách nhà cung cấp";
        throw new Error(message);
    }
};

/**
 * Thêm nhà cung cấp mới
 * @param {*} data 
 * @returns 
 */
export const createSupplierApi = async (data) => {
    try{
        const res = await axios.post("/manufacturer", data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể tạo nhà cung cấp");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể tạo nhà cung cấp";
        throw new Error(message);
    }
};

/**
 * Cập nhật nhà cung cấp
 * @param {*} id 
 * @param {*} data 
 * @returns 
 */
export const updateSupplierApi = async (id, data) => {
    try{
        const res = await axios.put(`/manufacturer/${id}`, data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể cập nhật nhà cung cấp");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể cập nhật nhà cung cấp";
        throw new Error(message);
    }
};

/**
 * Xóa nhà cung cấp
 * @param {*} id 
 * @returns 
 */
export const deleteSupplierApi = async (id) => {
    try{
        const res = await axios.delete(`/manufacturer/${id}`);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể xóa nhà cung cấp");
        }      
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể xóa nhà cung cấp";
        throw new Error(message);
    }
};