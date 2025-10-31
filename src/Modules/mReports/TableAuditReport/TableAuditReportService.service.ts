import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class TableAuditReportService{
    Service:Service;
    constructor(){
        this.Service = new Service();
    }
    async GetTableAuditReportService(GetTableAuditReportServiceEntityObj:any){
        return await this.Service.post(SIMPOLO_END_POINT,"Reports/GetTableAuditReport",GetTableAuditReportServiceEntityObj)
    }
}