import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class OutboundTrackingService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    //Panel 1
    async getPendingOBDsVLPDCreationService (PendingOBDsVLPDCreationEntityObject:any) {
        // 
        return await this.Service.autocomplete(SIMPOLO_END_POINT,'Outbound/GetPendingOBDForVLPDCreation',PendingOBDsVLPDCreationEntityObject)
    }
    //Panel 2
    async getPickNCheckPendingService (PickNCheckPendingEntityObject:any) {
        // 
         return await this.Service.autocomplete(SIMPOLO_END_POINT,'Outbound/GetPick_CheckPendingList',PickNCheckPendingEntityObject)
     }
     //Panel 3
     async getPGIPendingDataService (PGIPendingDataEntityObject:any) {
         
         return await this.Service.autocomplete(SIMPOLO_END_POINT,'Outbound/GetPGIPendingList',PGIPendingDataEntityObject)
     } 
     //Panel 4
     async getDeliveriesPendingDataService (DeliveriesPendingDataEntityObject:any) {
         
         return await this.Service.autocomplete(SIMPOLO_END_POINT,'Outbound/GetDeliveriesPendingList',DeliveriesPendingDataEntityObject)
     }
    //Panel 5
    async getPODPendingDataService (PODPendingEntityObject:any) {
        // 
         return await this.Service.autocomplete(SIMPOLO_END_POINT,'Outbound/GetPODPendingList',PODPendingEntityObject)
     }
    
     async GetOBDPEndingCountService (OBDPEndingCountEntityObject:any) {
         
        return await this.Service.post(SIMPOLO_END_POINT,'OutBoundTracking/GetOBDPEndingCount',OBDPEndingCountEntityObject)
    }
}