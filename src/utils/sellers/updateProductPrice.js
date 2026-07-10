import {calculateProduct} from "./calculateProduct";

/**
 * Cap nhat don gia san pham
 */
export const updateProductPrice = (products, index, value) => {
    const newList = [...products];
    newList[index] = calculateProduct({
        ...newList[index],
        price: Number(value) || 0
    });
    return newList;
};