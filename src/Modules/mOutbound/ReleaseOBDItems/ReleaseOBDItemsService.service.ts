import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class ReleaseOBDItemsService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getReleaseOBDItemsService (ReleaseOBDItemsEntityObject:any) {
       //  
        return await this.Service.post(SIMPOLO_END_POINT,'Outbound/GetOBDwiseItem',ReleaseOBDItemsEntityObject)
    }
    async RegenerateSuggetionsService (RegenerateSuggetionsEntityObject:any) {
         
         return await this.Service.post(SIMPOLO_END_POINT,'Outbound/saveBulkReleaseItemsForOBD',RegenerateSuggetionsEntityObject)
    }
    async ReleaseOutboundSugessionsService (RegenerateSuggetionsEntityObject:any) {
         
         return await this.Service.post(SIMPOLO_END_POINT,'ReleaseOutBound/ReleaseOutboundSugessions',RegenerateSuggetionsEntityObject)
    }
}