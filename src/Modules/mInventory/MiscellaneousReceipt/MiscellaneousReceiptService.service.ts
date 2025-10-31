import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class MiscellaneousReceiptService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getLoadMaterialDetailsService (LoadMaterialDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inventory/GetMiscellaneousReceipt',LoadMaterialDetailsEntityObject)
    }
    async getMiscellaneousReceiptDataService (MiscellaneousReceiptEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inventory/GetMiscellaneousReceiptTableData',MiscellaneousReceiptEntityObject)
    }
    async ReceiveService (ReceiveEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inventory/UpdateMisslleniousReceipt',ReceiveEntityObject)
    }
}