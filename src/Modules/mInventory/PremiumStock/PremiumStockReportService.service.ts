import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
import { GetColumnOptionsEntityObject } from './PremiumStockReportUtils'

export class PremiumStockReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    
    async getCurrentStockReportService (CurrentStockReportEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inventory/GetPremiumStock',CurrentStockReportEntityObject)
    }
    async GetColumnsWithMenuIDService (GetColumnOptionsEntityObject:GetColumnOptionsEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inventory/GetColumns',GetColumnOptionsEntityObject)
    }
    async SetColumnOptionsService (ColumnOptionsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inventory/UpsertColumns',ColumnOptionsEntityObject)
    }  
    async PrintService (PrintServiceEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/CurrentStock_PrintLabel',PrintServiceEntityObject)
    }
    async getMovementStockService (MovementStockReportEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inventory/GetMovementStock',MovementStockReportEntityObject)
    } 
    async getUpsertMovementStock (UpsertMovementStockEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inventory/UpsertMovementStock',UpsertMovementStockEntityObject)
    } 
}
