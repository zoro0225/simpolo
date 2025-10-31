import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class OutboundDetailsServiceReport{
    Service:Service;
    constructor(){
        this.Service = new Service();
    }
    async OutboundSummaryService(OutboundSummaryServiceEntityObj:any){
        return await this.Service.post(SIMPOLO_END_POINT,"Reports/GetOutboundDetailsReport",OutboundSummaryServiceEntityObj)
    }
}