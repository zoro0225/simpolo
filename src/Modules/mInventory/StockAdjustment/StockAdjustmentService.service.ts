import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class StockAdjustmentService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetStockAdjustmentService (CycleCountsReportEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/GetStockAadjustmentNewList',CycleCountsReportEntityObject)
    }
    async IntiateStockService (IntiateStockEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/InitiateStock',IntiateStockEntityObject)
    }
  
}