import axios from "../../../api/axios";

/**
 * 
 * @param {*} params 
 * @returns 
 */
export const getReportReceiptApi = async (params) => {
    try{
        const res = await axios.get("/reportreceipts", { params });
        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được danh sách báo cáo");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được danh sách báo cáo";
        throw new Error(message);
    }
};

export const getReportReceiptDetailApi = async (params) => {
    try{
        const date = params.date;
        const res = await axios.get(`/reportreceipts/byDate/${encodeURIComponent(date)}`, 
        { 
            params: {
                page: params.page,
                limit: params.limit
            }
        });
        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không lấy được chi tiết báo cáo");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể lấy được chi tiết báo cáo";
        throw new Error(message);
    }
}