import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class TenantListService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getTenantListService (TenantListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/GetTenantList',TenantListEntityObject)
    }
}