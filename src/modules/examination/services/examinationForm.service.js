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