import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class OutboundTransactionHistoryServiceReport{
    Service:Service;
    constructor(){
        this.Service = new Service();
    }
    async OutboundTransactionHistoryService(OutboundTransactionHistoryServiceEntityObj:any){
        return await this.Service.post(SIMPOLO_END_POINT,"Reports/GetOBDTransactionList",OutboundTransactionHistoryServiceEntityObj)
    }
}