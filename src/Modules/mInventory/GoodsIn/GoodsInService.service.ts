import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class GoodsInService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    //panel 1 table 
    async GetSuggestedListService (SuggestedListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inbound/GetGoodsInSuggestedPutAwayList',SuggestedListEntityObject)
    }
    //panel 3
    async ReceiveMSPsPutawayListService (ReceiveMSPsPutawayListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inbound/ReceiveMSPsPutawayList',ReceiveMSPsPutawayListEntityObject)
    }
    //panel 3 table
    async GetGoodsInListService (GoodsInListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inbound/Get_ReceiveMSPsPutawayList',GoodsInListEntityObject);
    }
    async DeletePutwayListService (DeletePutwayListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inbound/DeleteGoodsInRecieveddetails',DeletePutwayListEntityObject)
    }
}