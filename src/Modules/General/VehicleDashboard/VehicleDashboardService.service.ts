import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";


export class VehicleDashboardService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getVehicleDesignService(VehicleDesignEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Reports/GetVehicleManagementData', VehicleDesignEntityObject)
    }
    async GetVehicalDashbordgateinService(VehicleDesignEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Common/GetVehicalDashbordgatein', VehicleDesignEntityObject)
    }
}