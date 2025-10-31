import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class VehicleManagementReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getVehicleInOutDataService(GetLoadingScanObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/VehicleEntryAndExitReport", GetLoadingScanObject)
    }
}