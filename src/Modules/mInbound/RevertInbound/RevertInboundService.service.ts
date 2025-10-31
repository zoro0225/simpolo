import { SIMPOLO_END_POINT } from './../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class RevertInboundService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
   
    async getRevertInboundService (RevertInboundEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'Inbound/GetRevertInboundList',RevertInboundEntityObject)
    }
    async GetGRNUpdateDetailsService (GetGRNUpdateDetailsEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'Inbound/GetRevertGRNDetails',GetGRNUpdateDetailsEntityObject)
    }
    async RevertGRNService(GetGRNUpdateDetailsEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'Inbound/RevertGRNDetails',GetGRNUpdateDetailsEntityObject)
    }
    async RevertShipmmentExpectedService (RevertShipmmentExpectedEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'Inbound/RevertShipmmentExpected',RevertShipmmentExpectedEntityObject)
    }
    async RevertShipmmentReceivedService (RevertShipmmentReceivedEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'Inbound/RevertShipmmentReceived',RevertShipmmentReceivedEntityObject)
    }
    async RevertShipmmentCloseService (RevertShipmmentCloseEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'Inbound/ShipmentCloseDetails',RevertShipmmentCloseEntityObject)
    }
}