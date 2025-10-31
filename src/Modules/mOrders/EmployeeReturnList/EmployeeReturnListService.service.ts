import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
import { POListEntityObject } from './EmployeeReturnListUtils'
export class EmployeeReturnListService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getPOListService (POListEntityObject:POListEntityObject) {
        // 
        return await this.Service.post(SIMPOLO_END_POINT,'Common/GetEmployeeReturnList',POListEntityObject)
    }
}