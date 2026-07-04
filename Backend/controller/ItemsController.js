import { CalculateTotalPrice } from '../Utils/TotalItems.js';
import { ExpensiveItems}  from '../Utils/ExpensiveItem.js';

export const calculateItems = (req, res) => {
    try{
        const items = req.body;
        const totalPrice = CalculateTotalPrice(items);
        const expensiveItem = ExpensiveItems(items);
        res.status(200).json({totalPrice, expensiveItem});
    }
    catch(error){
        res.status(500).json({error: 'An error occurred while calculating items.'});
    }
};