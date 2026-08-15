import axios from "../../../api/axios";

/**
 * Lấy danh sách giong thu cung
 * @param {Object} params - Tham số truy vấn
 * @returns {Promise<Object>} - Dữ liệu giong thu cung
 */
export const getPetbreedsApi = async (params) => {
    try{
        const res = await axios.get("/petbreed", { params });

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được danh sách giong thu cung");
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách giong thu cung";
        throw new Error(message);
    }
};

/**
 * Thêm giong thu cung mới
 * @param {*} data 
 * @returns 
 */
export const createPetbreedsApi = async (data) => {
    try{
        const res = await axios.post("/petbreed", data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể tạo giong thu cung");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể tạo giong thu cung";
        throw new Error(message);
    }
};

/**
 * Cập nhật giong thu cung
 * @param {*} id 
 * @param {*} data 
 * @returns 
 */
export const updatePetbreedsApi = async (id, data) => {
    try{
        const res = await axios.put(`/petbreed/${id}`, data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể cập nhật giong thu cung");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể cập nhật giong thu cung";
        throw new Error(message);
    }
};

/**
 * Xóa giong thu cung
 * @param {*} id 
 * @returns 
 */
export const deletePetbreedsApi = async (id) => {
    try{
        const res = await axios.delete(`/petbreed/${id}`);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể xóa giong thu cung");
        }      
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể xóa giong thu cung";
        throw new Error(message);
    }
};
