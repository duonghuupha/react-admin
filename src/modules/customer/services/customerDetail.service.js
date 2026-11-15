import axios from "../../../api/axios";

export const getCustomerInfoApi = async (id) => {
    try{
        const res = await axios.get(`/customer/info/${id}`);
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không lấy được thông tin khách hàng");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được thông tin khách hàng";
        throw new Error(message);
    }
}

export const getCustomerHistoryApi = async (id, params) => {
    try{
        const res = await axios.get(`/customer/history/${id}`, {params});
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không lấy được danh sách phiếu mua hàng của khách hàng");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách phiếu mua hàng của khách hàng";
        throw new Error(message);
    }
}

export const getDebtCustomerApi = async (customerId) => {
    try{
        const res = await await axios.get(`/customer/${customerId}/debtDetail`);
        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được công nợ khách hàng");
        }      
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không lấy được công nợ khách hàng";
        throw new Error(message);
    }
}