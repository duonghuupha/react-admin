import axios from "../../../api/axios";

/**
 * Lấy danh sách phiếu nhập kho
 * @param {Object} params - Tham số truy vấn
 * @returns {Promise<Object>} - Dữ liệu nhập kho
 */
export const getImportApi = async (params) => {
    try{
        const res = await axios.get("/imports", { params });

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được danh sách phiếu nhập kho");
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách phiếu nhập kho";
        throw new Error(message);
    }
};

/**
 * Thêm sản phiếu nhập kho
 * @param {*} data 
 * @returns 
 */
export const createImportApi = async (data) => {
    try{
        const res = await axios.post("/imports", data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể tạo mới phiếu nhập kho");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể tạo mới phiếu nhập kho";
        throw new Error(message);
    }
};

/**
 * Cập nhật phiếu nhập kho
 * @param {*} id 
 * @param {*} data 
 * @returns 
 */
export const updateImportApi = async (id, data) => {
    try{
        const res = await axios.put(`/imports/${id}`, data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể cập nhật phiếu nhập kho");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể cập nhật phiếu nhập kho";
        throw new Error(message);
    }
};

/**
 * Xóa sản phiếu nhập kho
 * @param {*} id 
 * @returns 
 */
export const deleteImportApi = async (id) => {
    try{
        const res = await axios.delete(`/imports/${id}`);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể xóa phiếu nhập kho");
        }      
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể xóa phiếu nhập kho";
        throw new Error(message);
    }
};

/**
 * Lấy danh sách phiếu nhập kho
 * @param {Object} params - Tham số truy vấn
 * @returns {Promise<Object>} - Dữ liệu nhập kho
 */
export const getImportItemsApi = async (id) => {
    try{
        const res = await axios.get(`/imports/details/${id}`);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được danh sách san phẩm trong phiếu nhập kho");
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách san phẩm trong phiếu nhập kho";
        throw new Error(message);
    }
};

/**
 * 
 * @param {*} id 
 * @returns 
 */
export const getImportInfoApi = async (id) => {
    try{
        const res = await axios.get(`/imports/info/${id}`);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được thông tin phiếu nhập kho");
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được thông tin phiếu nhập kho";
        throw new Error(message);
    }
}

/*************************************************** Cac ham phu lien quan ******************************************* */

/**
 * Lấy danh sách nhà cung cấp (dạng combo)
 * @returns 
 */
export const getListComboManuApi = async () => {
    try{
        const res = await axios.get("/manufacturer/combo");

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được danh sách nhà cung cấp");
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách nhà cung cấp";
        throw new Error(message);
    }
};

export const getListComboProductApi = async (params) => {
    try{
        const res = await axios.get("/products/combo", {params});

        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không lấy được danh sách sản phẩm")
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách sản phẩm";
        throw new Error(message);
    }
}