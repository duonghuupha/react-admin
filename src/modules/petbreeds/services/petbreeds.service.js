import axios from "../../../api/axios";

/**
 * Lấy danh sách giống thú cưng
 * @param {Object} params - Tham số truy vấn
 * @returns {Promise<Object>} - Dữ liệu giống thú cưng
 */
export const getPetbreedsApi = async (params) => {
    try{
        const res = await axios.get("/petbreed", { params });

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được danh sách giống thú cưng");
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách giống thú cưng";
        throw new Error(message);
    }
};

/**
 * Thêm giống thú cưng mới
 * @param {*} data 
 * @returns 
 */
export const createPetbreedsApi = async (data) => {
    try{
        const res = await axios.post("/petbreed", data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể tạo giống thú cưng");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể tạo giống thú cưng";
        throw new Error(message);
    }
};

/**
 * Cập nhật giống thú cưng
 * @param {*} id 
 * @param {*} data 
 * @returns 
 */
export const updatePetbreedsApi = async (id, data) => {
    try{
        const res = await axios.put(`/petbreed/${id}`, data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể cập nhật giống thú cưng");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể cập nhật giống thú cưng";
        throw new Error(message);
    }
};

/**
 * Xóa giống thú cưng
 * @param {*} id 
 * @returns 
 */
export const deletePetbreedsApi = async (id) => {
    try{
        const res = await axios.delete(`/petbreed/${id}`);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể xóa giống thú cưng");
        }      
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể xóa giống thú cưng";
        throw new Error(message);
    }
};
