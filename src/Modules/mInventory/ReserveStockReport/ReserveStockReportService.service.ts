import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from './../../../common/axiosSetup';

export class ReserveStockReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetReserveStockReportService(ReserveStockReportEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inventory/GetReserveStockReport', ReserveStockReportEntityObject)
    }
}