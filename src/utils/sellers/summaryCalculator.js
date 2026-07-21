/**
 * Tinh toan tong so luong, tong tien hang, giam gia va thanh tien sau giam gia
 * @param {*} param0 
 * @returns 
 */
export const calculateSummary = ({products, discount} = {}) => {

    // Chuan hoa giam gia
    discount = Number(discount) || 0;
    products = Array.isArray(products) ? products : [];

    // Tong so luong
    const totalQty = (products || []).reduce((sum, product) =>{
        return sum + (Number(product.quantity) || 0);
    }, 0);

    // Tong tien hang
    const totalAmount = (products || []).reduce((sum, product) => {
        return sum + (Number(product.total) || 0);
    }, 0);

    // Thanh tien sau giam gia
    const finalTotal = Math.max(0, totalAmount - (discount <= 100 ? totalAmount * discount / 100 : discount));
    
    return {
        totalQty,
        totalAmount,
        discount,
        finalTotal
    };
};
