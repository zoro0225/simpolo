import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class SOCancelinfoService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async Get_SOcancelReport(Get_ReceiptPendingReportEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetSOInfo", Get_ReceiptPendingReportEntityObject)
    }
}