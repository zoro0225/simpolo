import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class GRNPendingService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getGRNPendingListService(getGRNPendingListEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/getGRNPendingList", getGRNPendingListEntityObject)
    }
}