import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class SkipLogServiceReport{
    Service:Service;
    constructor(){
        this.Service = new Service();
    }
    async SkipLogService(SkipLogServiceEntityObj:any){
        return await this.Service.post(SIMPOLO_END_POINT,"Reports/GetSkipLogDataReport",SkipLogServiceEntityObj)
    }
    async ClearSkipLogService(ClearSkipLogEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/ClearAuditSkipLog", ClearSkipLogEntityObject)
    }
}