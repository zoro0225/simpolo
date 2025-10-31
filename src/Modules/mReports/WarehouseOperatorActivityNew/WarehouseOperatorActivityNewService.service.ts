import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class WarehouseOperatorServiceReport{
    Service:Service;
    constructor(){
        this.Service = new Service();
    }
    async pickperformanceService(WarehouseOperatorServiceEntityObj:any){
        return await this.Service.post(SIMPOLO_END_POINT,"Reports/GetWarehouseOperatorActivity",WarehouseOperatorServiceEntityObj)
    }
}