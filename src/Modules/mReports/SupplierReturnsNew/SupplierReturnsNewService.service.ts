import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class SupplierReturnsService{
    Service:Service;
    constructor(){
        this.Service = new Service();
    }
    async getSupplierReturnsService(SupplierReturnsServiceEntityObj:any){
        return await this.Service.post(SIMPOLO_END_POINT,"Reports/GetSupplierReturnsReport",SupplierReturnsServiceEntityObj)
    }
}