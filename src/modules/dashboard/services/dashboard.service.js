import axios from "../../../api/axios";

/**
 * Lấy dữ liệu dashboard
 * @param {Object} params - Tham số truy vấn
 * @returns {Promise<Object>} - Dữ liệu dashboard
 */
export const getDashboardApi = async (params) => {
    try{
        const res = await axios.get("/dashboard", { params });

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được dữ liệu dashboard");
        }

        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được dữ liệu dashboard";
        throw new Error(message);
    }
};