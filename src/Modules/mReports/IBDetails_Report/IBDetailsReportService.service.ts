import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class IBDetailsReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetIBSummaryReportService(GetIBSummaryReportEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetInboundDetailsReport", GetIBSummaryReportEntityObject)
    }
}