import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class OutboundCreationService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getSOService (SOEntityObject:any) {
       //  
        return await this.Service.post(SIMPOLO_END_POINT,'Outbound/GetSOsList',SOEntityObject)
    }
    async CreateOutboundService (CreateOutboundEntityObject:any) {
        //  
         return await this.Service.post(SIMPOLO_END_POINT,'Outbound/UpsertOBD',CreateOutboundEntityObject)
     }
 
}