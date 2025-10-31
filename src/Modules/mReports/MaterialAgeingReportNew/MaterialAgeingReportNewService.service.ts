import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class MaterialAgeingReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getMaterialAgeingNewService(getMaterialAgeingReportEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetMaterialAgeingReport", getMaterialAgeingReportEntityObject)
    }
}