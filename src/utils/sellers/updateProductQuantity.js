import {calculateProduct} from "./calculateProduct";

export const updateProductQuantity = (products, index, value) => {
    const newList = [...products];
    newList[index] = calculateProduct({
        ...newList[index],
        quantity: Number(value) || 0
    });
    return newList;
}