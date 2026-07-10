/**
 * Tinh lai thong tin cua 1 san pham
 */
export const calculateProduct = (product) => {
    const quantity = Number(product.quantity) || 0;
    const price = Number(product.price) || 0;
    const discount = Number(product.discount) || 0;

    let finalPrice = price;
    if (discount > 0) {
        if (discount <= 100) {
            // % giảm trên 1 sản phẩm
            finalPrice = price - (price * discount / 100);
        } else {
            // giảm tiền trên 1 sản phẩm
            finalPrice = price - discount;
        }
    }
    // không cho âm
    if (finalPrice < 0) finalPrice = 0;

    return {
        ...product,
        total: finalPrice * quantity
    };
};