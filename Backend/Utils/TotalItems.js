export const CalculateTotalPrice = (items) => {
        let totalPrice = 0;
        items.forEach(item => {
            totalPrice += item.price;
        });
        return totalPrice;
    };