import axios from "../../../api/axios";

export const getExpensesApi = async (params) => {
    try{
        const res = await axios.get("/expenses", {params});
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không thể lấy được danh sách phiếu chi");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách phiếu chi";
        throw new Error(message);
    }
}

export const createExpensesApi = async (data) => {
    try{
        const res = await axios.post("/expenses", data);
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không thể tạo mới phiếu chi");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể tạo mới phiếu chi";
        throw new Error(message);
    }
}

export const updateExpensesApi = async (id, data) => {
    try{
        const res = await axios.put(`/expenses/${id}`, data);
        if (res.data.status !== "success"){
            throw new Error(res.data.message || "Không thể cập nhật phiếu chi");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể cập nhật phiếu chi";
        throw new Error(message);
    }
}

export const deleteExpensesApi = async (id, data) => {
    try{
        const res = await axios.put(`/expenses/${id}`, {data});
        if (res.data.status !== "success"){
            throw new Error(res.data.message || "Không thể xóa phiếu chi");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể xóa phiếu chi";
        throw new Error(message);
    }
}
/***********************Cac ham phu lien quan***************************************************** */
export const getListComboSupplierApi = async () => {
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
}

export const getDebtSupplierApi = async (supplierId) => {
    try{
        const res = await axios.get(`/manufacturer/${supplierId}/debt`);
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không thể lấy được danh sách công nợ nhà cung cấp");
        }
        return res.data; console.log(res.data);
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách công nợ nhà cung cấp";
        throw new Error(message);
    }
}