import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class LogAuditReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getLogAuditService(LogAuditServiceEntityObj: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetLogAuditData", LogAuditServiceEntityObj)
    }
    async clearLogAuditDataService(LogAuditServiceEntityObj: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/clearLogAuditData", LogAuditServiceEntityObj)
    }
}