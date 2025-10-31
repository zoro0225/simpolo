import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class ReceiptPendingReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async Get_ReceiptPendingReportService(Get_ReceiptPendingReportEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetReceiptPendingReport", Get_ReceiptPendingReportEntityObject)
    }
}