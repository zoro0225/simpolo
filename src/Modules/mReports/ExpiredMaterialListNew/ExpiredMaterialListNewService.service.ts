import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class ExpiredMaterialService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetExpiredMaterialReportService(GetExpiredMaterialReportEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetExpiredMaterialReport", GetExpiredMaterialReportEntityObject)
    }

}