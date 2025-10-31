import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
import { KitPlannerListEntityObject } from './KittingListUtils'

export class KitPlannerListService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getKitPlannerListService (KitPlannerListEntityObject:KitPlannerListEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/GetKittingList',KitPlannerListEntityObject)
    }
    async getKitChildDataService(KitChildDataEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'POSO/GetChildItemsForKitting', KitChildDataEntityObject)
    }
}