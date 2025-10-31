import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class CycleCountReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetCycleCountReportListService (CycleCountsReportEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'Reports/GetCycleCountReport',CycleCountsReportEntityObject)
    }
}
