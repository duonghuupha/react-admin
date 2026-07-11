/**
 * Kiem tra co duoc them san pham hay khong
 */
export const canAddProduct = (product, settings) => {
    const stock = Number(product.stock ?? 0);
    if(!settings.stock.allow_negative && stock <= 0){
        return false;
    }

    return true;
};

/**
 * Tra ve canh bao ton kho
 * @param {*} product 
 * @param {*} settings 
 */
export const getStockWarning = (product, settings) => {
    const stock = Number(product.stock ?? 0);
    const minStock = Number(product.min_stock ?? 0);
    if(settings.stock.allow_negative){
        if(stock < 0){
            return `Sản phẩm đang âm kho (${stock}).`;
        }
        if(stock === 0){
            return "Sản phẩm đã hết hàng";
        }
    }

    if(settings.stock.warning_minimum){
        if(stock > 0 && stock <= minStock){
            return `Sản phẩm chỉ còn ${stock}, dưới mức tồn tối thiểu.`;
        }
    }
    return null;
};