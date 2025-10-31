import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class CycleCountListService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getCycleCountListService (CycleCountListEntityObject:any) {         
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/GetCycleCountList',CycleCountListEntityObject)
    }
    async DeleteCycleCountItemService (DeleteCycleCountItemEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/DeleteCyclecountlist',DeleteCycleCountItemEntityObject)
    }
}