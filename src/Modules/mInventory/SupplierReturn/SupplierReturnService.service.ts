import { SIMPOLO_END_POINT} from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class SupplierReturnService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getSupplierReturnService(SupplierReturnEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/GetSupplierReturnlist',SupplierReturnEntityObject)
    }
    async getTransferSupplierReturnService(TransferSupplierReturnEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/TransferSupplierReturns',TransferSupplierReturnEntityObject)
    }
}