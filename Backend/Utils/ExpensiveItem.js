
export const ExpensiveItems = (items) => {
    let expensiveItem = items[0];
    items.forEach((item)=> {
        if(item.price > expensiveItem.price){
            expensiveItem = item
        }
    });
    return expensiveItem

};