import axios from "../../../api/axios";

export const getReceiptsApi = async (params) => {
    try{
        const res = await axios.get("/receipts", {params});
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Khong the lay danh sach phieu thu");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "KHong the lay duoc danh sach hoa don"
    }
}

export const createReceiptsApi = async (data) => {
    try{
        const res = await axios.post("/receipts", data);
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Khgon the tao moi phieu thu");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Khong the tao moi phieu nhap";
        throw new Error(message);
    }
}

export const updateReceiptsApi = async (id, data) => {
    try{
        const res = await axios.put(`/reseipts/${id}`, data);
        if (res.data.status !== "success"){
            throw new Error(res.data.message || "Khong the cap nhat phieu thu");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Khogn the cap nhat phieu thu"
        throw new Error(message);
    }
}