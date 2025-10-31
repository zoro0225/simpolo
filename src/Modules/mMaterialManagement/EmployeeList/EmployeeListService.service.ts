import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from '../../../common/axiosSetup';

export class EmployeeListService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getEmployeeListService (EmployeeListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/GetEmployeeList',EmployeeListEntityObject)
    }
    async UpsertEmployeeService (UpsertEmployeeEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/UpsertEmployee',UpsertEmployeeEntityObject)
    }
}
