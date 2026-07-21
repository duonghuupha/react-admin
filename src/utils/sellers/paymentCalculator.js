export const calculatePayment = ({finalTotal = 0, cash_amount = 0, bank_amount = 0} = {}) => {
    // chuan hoa du lieu
    finalTotal = Number(finalTotal) || 0;
    cash_amount = Number(cash_amount) || 0;
    bank_amount = Number(bank_amount) || 0;

    // tong tien khach dua
    const customer_pay = cash_amount + bank_amount;

    // tien thua / no
    const balance = finalTotal - customer_pay;
    const customer_return = balance < 0 ? Math.abs(balance) : balance

    return {cash_amount, bank_amount, customer_pay, balance, customer_return};
};