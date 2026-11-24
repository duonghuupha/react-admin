import axios from "../../../api/axios";

export const getSellerItemApi= async(id) => {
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

export const getReceiptDetailApi= async(id) => {
    try{
        const res = await axios.get(`/receipts/detail/${id}`);
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không lấy được thông tin phiếu thu");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không lấy được thông tin phiếu thu";
        throw new Error(message);
    }
}