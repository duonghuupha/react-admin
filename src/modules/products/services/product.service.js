import axios from "../../../api/axios";

/**
 * Lấy danh sách sản phẩm
 * @param {Object} params - Tham số truy vấn
 * @returns {Promise<Object>} - Dữ liệu sản phẩm
 */
export const getProductsApi = async (params) => {
    const res = await axios.get("/products", { params });

    if(res.data.status !== "success") {
        throw new Error(res.data.message || "Không lấy được danh sách sản phẩm");
    }

    return res.data;
};

/**
 * Thêm sản phẩm mới
 * @param {*} data 
 * @returns 
 */
export const createProductApi = async (data) => {
    try{
        const res = await axios.post("/products", data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể tạo sản phẩm");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể tạo sản phẩm";
        throw new Error(message);
    }
};

/**
 * Cập nhật sản phẩm
 * @param {*} id 
 * @param {*} data 
 * @returns 
 */
export const updateProductApi = async (id, data) => {
    const res = await axios.put(`/products/${id}`, data);

    if(res.data.status !== "success") {
        throw new Error(res.data.message || "Không thể cập nhật sản phẩm");
    }
    return res.data;
};

/**
 * Xóa sản phẩm
 * @param {*} id 
 * @returns 
 */
export const deleteProductApi = async (id) => {
    const res = await axios.delete(`/products/${id}`);

    if(res.data.status !== "success") {
        throw new Error(res.data.message || "Không thể xóa sản phẩm");
    }      
    return res.data;
};

/*************************************************** Cac ham phu lien quan ******************************************* */

/**
 * Lấy danh sách đơn vị tính (dạng combo)
 * @returns 
 */
export const getListComboUnitsApi = async () => {
    const res = await axios.get("/units/combo");

    if(res.data.status !== "success") {
        throw new Error(res.data.message || "Không lấy được danh sách đơn vị tính");
    }

    return res.data;
};

/**
 * Lấy danh sách danh mục (dạng combo)
 * @returns 
 */
export const getListComboCateApi = async () => {
    const res = await axios.get("/categories/combo");

    if(res.data.status !== "success") {
        throw new Error(res.data.message || "Không lấy được danh sách danh mục");
    }

    return res.data;
};