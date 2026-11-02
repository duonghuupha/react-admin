import axios from "../../../api/axios";

/**
 * Lấy danh sách hóa đơn
 * @param {Object} params - Tham số truy vấn
 * @returns {Promise<Object>} - Dữ liệu nhập kho
 */
export const getSellersApi = async (params) => {
    try{
        const res = await axios.get("/sellers", { params });

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được danh sách hóa đơn");
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách hóa đơn";
        throw new Error(message);
    }
};

/**
 * Thêm sản hóa đơn
 * @param {*} data 
 * @returns 
 */
export const createSellersApi = async (data) => {
    try{
        const res = await axios.post("/sellers", data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể tạo mới hóa đơn");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể tạo mới hóa đơn";
        throw new Error(message);
    }
};

/**
 * Cập nhật hóa đơn
 * @param {*} id 
 * @param {*} data 
 * @returns 
 */
export const updateSellersApi = async (id, data) => {
    try{
        const res = await axios.put(`/sellers/${id}`, data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể cập nhật hóa đơn");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể cập nhật hóa đơn";
        throw new Error(message);
    }
};

/**
 * Xóa sản hóa đơn
 * @param {*} id 
 * @returns 
 */
export const deleteSellersApi = async (id) => {
    try{
        const res = await axios.delete(`/sellers/${id}`);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể xóa hóa đơn");
        }      
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể xóa hóa đơn";
        throw new Error(message);
    }
};

export const getSellerItmeApi= async(id) => {
    try{
        const res = await axios.get(`/sellers/details/${id}`);
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không lấy được danh sách sản phẩm theo hóa đơn");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không lấy được danh sách sản phẩm theo hóa đơn";
        throw new Error(message);
    }
}

export const getPaymentApi= async(id) => {
    try{
        const res = await axios.get(`/sellers/details_payment/${id}`);
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không lấy được phương thức thanh toán theo hóa đơn");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không lấy được phương thức theo hóa đơn";
        throw new Error(message);
    }
}

export const getSellerInfoApi= async(id) => {
    try{
        const res = await axios.get(`/sellers/info_seller/${id}`);
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không lấy được thông tin hóa đơn");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không lấy được thông tin hóa đơn";
        throw new Error(message);
    }
}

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

/*************************************************** Cac ham phu lien quan ******************************************* */

/**
 * Lấy danh sách khách hàng (dạng combo)
 * @returns 
 */
export const getListComboCustomerApi = async (params) => {
    try{
        const res = await axios.get("/customer/combo", {params});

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
 * 
 * @param {*} params 
 * @returns 
 */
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

export const getDebtCustomerApi = async (customerId) => {
    try{
        const res = await await axios.get(`/customer/${customerId}/debt`);
        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được công nợ khách hàng");
        }      
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không lấy được công nợ khách hàng";
        throw new Error(message);
    }
}