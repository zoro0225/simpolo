import { Service } from "../../../common/axiosSetup";

export class ReceiptConfirmationReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async ReceivingConfirmationReportService (ReceivingConfirmationReportEntityObject:any) {
        return await this.Service.post("",'InboundTracking/Get_IinboundTraacking_RCR',ReceivingConfirmationReportEntityObject)
    }
}