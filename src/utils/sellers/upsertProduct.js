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

            return {
                ...p, quantity: Number(p.quantity) + 1,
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