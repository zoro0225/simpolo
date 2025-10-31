import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class ConsolidatedWarehouseReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetConsolidatedWHReportService(GetConsolidatedWHReportEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetWareHouse_StockInformation_Report", GetConsolidatedWHReportEntityObject)
    }
}