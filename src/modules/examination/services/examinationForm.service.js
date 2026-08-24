import axios from "../../../api/axios";

export const getDatasService = async () => {
    try{
        const res = await axios.get("/services/data_list");
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Khong lay duoc danh sach dich vu");
        }
        return res.data;
    }catch(error){
        const message = error.reponse?.data?.message || error.message || "Khong lay duoc danh sach dich vu";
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
/******************************************Cac ham phu lien quan ********************************************/

/**
 * 
 * @param {*} params 
 * @returns 
 */
export const getListComboCustomer = async (params) => {
    try{
        const res = await axios.get("/customer/combo", {params});
        //console.log("Combo customer reponse:", res.data);
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không lấy được danh sách khách hàng");
        }
        return res.data;
    }catch(error){
        //console.error("Combo customer error: ", error);
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách khách hàng";
        throw new Error(message);
    }
}