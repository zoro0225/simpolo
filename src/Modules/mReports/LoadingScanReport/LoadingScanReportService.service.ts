import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class LoadingScanReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getLoadingScanDataService(GetLoadingScanObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/LoadingScanReport", GetLoadingScanObject)
    }
    async getStockAdjustmentDataService(GetStockAdjustmentObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/StockAdjustmentReport", GetStockAdjustmentObject)
    }
}