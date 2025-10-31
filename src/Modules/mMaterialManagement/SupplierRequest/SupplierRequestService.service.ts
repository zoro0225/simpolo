import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class SupplierRequestService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getSupplierRequestService (SR_EntityObject:any) {
       //  
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/GetSupplierDetails',SR_EntityObject)
    }
    async getSaveUpdateSupplierDetailsService (SaveUpdateSupplierDetailsEntityObject:any) {
        
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/UpsertSupplierDetails',SaveUpdateSupplierDetailsEntityObject)
    }
}