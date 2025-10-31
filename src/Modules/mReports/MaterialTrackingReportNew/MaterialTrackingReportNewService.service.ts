import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class MaterialTrackingReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetMaterialTrackingService(GetMaterialTrackingEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetMaterialTracking", GetMaterialTrackingEntityObject)
    }
}