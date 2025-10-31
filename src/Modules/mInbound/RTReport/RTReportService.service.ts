import { SIMPOLO_END_POINT } from './../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class RTReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }

    async getReceiveTallySheetDataService(ReceiveTallyEntityObject: any) {         
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/GetInboundDetails', ReceiveTallyEntityObject)
    }
    // get table 
    async getReceivingTallyReportService(ReceivingTallyReportEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Inbound/GetRTRDetails', ReceivingTallyReportEntityObject)
    }
    async PrintService(LabelEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/RTR_PrintLabels', LabelEntityObject)
    }
}