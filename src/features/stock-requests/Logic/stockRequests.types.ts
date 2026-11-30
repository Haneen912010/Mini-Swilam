import type { InventoryGrade } from "../../inventory/Logic/inventory.types";
export type StockRequest ={
    id:number,
    itemId?: number;
     grade?: InventoryGrade;
    projectName:string,
    requesterName:string,
    itemName:string,
    quantity:number,
    requestDate:string,
    status:"pending"|"approved"|"rejected"|"issued"
};