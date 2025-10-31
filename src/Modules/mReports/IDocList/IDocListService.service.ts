import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class IDocListService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }

    async getIDocListReportService(IDocListReportEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Reports/GetTotalIdocReport', IDocListReportEntityObject)
    }
}