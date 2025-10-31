import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class OperatorSummaryServiceReport{
    Service:Service;
    constructor(){
        this.Service = new Service();
    }
    async OperatorSummaryService(GetOperatorSummaryReportEntityObj:any){
        return await this.Service.post(SIMPOLO_END_POINT,"Reports/GetOperatorSummaryReport",GetOperatorSummaryReportEntityObj)
    }
}