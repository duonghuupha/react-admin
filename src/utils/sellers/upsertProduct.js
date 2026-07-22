/**
 * Them moi san pham hoac tang so luong neu da on tai
 */

export const upsertProduct = (products, product) => {
   const index = products.findIndex(p => p.id === product.id);

   // da ton tai thi tang so luong
   if(index !== -1){
        return products.map((p, i) => {
            if(i !== index){
                return p;
            }
            const qty = Number(p.quantity) + 1;
            const price = Math.max(0, Number(p.price) - (Number(p.discount) <= 100 ? Number(p.price) * Number(p.discount)/100 : Number(discount)));
            const total_product = qty * price; 
            return {
                ...p, quantity: qty, total: total_product
            }
        });
   }

   // chua co san pham thi them moi
   return [...products,
        {
            id: product.id,
            code: product.code,
            name: product.name,
            unit: product.unit,
            quantity: 1,
            discount: 0,
            price: product.sell_price,
            total: product.sell_price,
            exp_price: product.exp_price
        }
   ];
};