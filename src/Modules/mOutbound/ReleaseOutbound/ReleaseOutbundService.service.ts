import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class ReleaseOutboundService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getReleaseOBDService (ReleaseOBDEntityObject:any) {
       //  
        return await this.Service.post(SIMPOLO_END_POINT,'Outbound/GetOBDReleaseList',ReleaseOBDEntityObject)
    }
}