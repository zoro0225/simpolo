import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class MiscellaneousIssueService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getLoadMaterialDetailsService (LoadMaterialDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Inventory/GetMiscellaneousIssue',LoadMaterialDetailsEntityObject)
    }
    async getPickItemService (MiscellaneousIssueDataEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'Inventory/PickingItem',MiscellaneousIssueDataEntityObject)
    }
}