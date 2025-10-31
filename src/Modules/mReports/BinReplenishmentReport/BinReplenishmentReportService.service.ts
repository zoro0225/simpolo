import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class BinReplenishmentReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetBinReplenishmentReportService(GetBinReplenishmentReportEntityObject: any) {         
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetBinReplenishment", GetBinReplenishmentReportEntityObject)
    }
}