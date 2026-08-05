import axios from "../../../api/axios";

export const getReceiptsApi = async (params) => {
    try{
        const res = await axios.get("/receipts", {params});
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không thể lấy được danh sách phiếu thu");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách phiếu thu";
        throw new Error(message);
    }
}

export const createReceiptsApi = async (data) => {
    try{
        const res = await axios.post("/receipts", data);
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không thể tạo mới phiếu thu");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể tạo mới phiếu thu";
        throw new Error(message);
    }
}

export const updateReceiptsApi = async (id, data) => {
    try{
        const res = await axios.put(`/receipts/${id}`, data);
        if (res.data.status !== "success"){
            throw new Error(res.data.message || "Không thể cập nhật phiếu thu");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể cập nhật phiếu thu";
        throw new Error(message);
    }
}

export const deleteReceiptsApi = async (id, data) => {
    try{
        const res = await axios.put(`/receipts/${id}`, {data});
        if (res.data.status !== "success"){
            throw new Error(res.data.message || "Không thể xóa phiếu thu");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể xóa phiếu thu";
        throw new Error(message);
    }
}
/***********************Cac ham phu lien quan***************************************************** */
export const getListComboCustomerApi = async (params) => {
    try{
        const res = await axios.get("/customer/combo", {params});
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không thể lấy được danh sách khách hàng");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách khách hàng";
        throw new Error(message);
    }
}

export const getDebtCustomerApi = async (customerId) => {
    try{
        const res = await axios.get(`/customer/${customerId}/debt`);
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không thể lấy được công nợ khách hàng");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được công nợ khách hàng";
        throw new Error(message);
    }
}