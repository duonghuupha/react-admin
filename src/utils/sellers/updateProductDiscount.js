import {calculateProduct} from "./calculateProduct";

export const updateProductDiscount = (products, index, value) => {
    const newList = [...products];
    newList[index] = calculateProduct({
        ...newList[index],
        discount: Number(value) || 0
    });
    return newList;
}