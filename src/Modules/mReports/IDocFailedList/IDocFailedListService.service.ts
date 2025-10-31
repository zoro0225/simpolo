import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class IDocFailedListService{
    Service:Service;
    constructor(){
        this.Service = new Service();
    }
    async IdocFialedListService(IdocFialedListServiceEntityObj:any){
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetIDocFailedListReport", IdocFialedListServiceEntityObj)
    }
    async ActiveFailedIDocService(ActiveFailedIDocEntityObj: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/ActiveFailedIdoc", ActiveFailedIDocEntityObj)
    }
}