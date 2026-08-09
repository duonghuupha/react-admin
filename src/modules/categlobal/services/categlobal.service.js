import axios from "../../../api/axios";

export const getUnitsApi = async (params) => {
    try{
        const res = await axios.get("/units", {params});
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không lấy được danh sách đơn vị tính");
        }
        return res.data
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không lấy được danh sách đơn vị tính";
        throw new Error(message);
    }
}

export const createUnitsApi = async (data) => {
    try{
        const res = await axios.post("/units", data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể tạo đơn vị tính");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể tạo đơn vị tính";
        throw new Error(message);
    }
};

export const updateUnitsApi = async (id, data) => {
    try{
        const res = await axios.put(`/units/${id}`, data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể cập nhật đơn vị tính");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể cập nhật đơn vị tính";
        throw new Error(message);
    }
};

export const deleteUnitsApi = async (id) => {
    try{
        const res = await axios.delete(`/units/${id}`);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể xóa đơn vị tính");
        }      
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể xóa đơn vị tính";
        throw new Error(message);
    }
};
//===============================================================================================================//
//===============================================================================================================//
export const getCategoryApi = async (params) => {
    try{
        const res = await axios.get("/categories", {params});
        if(res.data.status !== "success"){
            throw new Error(res.data.message || "Không lấy được danh sách loại sản phẩm");
        }
        return res.data
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không lấy được danh sách loại sản phẩm";
        throw new Error(message);
    }
}

export const createCategoryApi = async (data) => {
    try{
        const res = await axios.post("/categories", data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể tạo loại sản phẩm");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể tạo loại sản phẩm";
        throw new Error(message);
    }
};

export const updateCategoryApi = async (id, data) => {
    try{
        const res = await axios.put(`/categories/${id}`, data);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể cập nhật loại sản phẩm");
        }
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể cập nhật loại sản phẩm";
        throw new Error(message);
    }
};

export const deleteCategoryApi = async (id) => {
    try{
        const res = await axios.delete(`/categories/${id}`);

        if(res.data.status !== "success") {
            throw new Error(res.data.message || "Không thể xóa loại sản phẩm");
        }      
        return res.data;
    }catch(error){
        const message = error.response?.data?.message || error.message || "Không thể xóa loại sản phẩm";
        throw new Error(message);
    }
};