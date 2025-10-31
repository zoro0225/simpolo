import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';
export class CustomerListService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getCustomerListService (CustomerListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/GetCustomerInfo',CustomerListEntityObject)
    }
    async DeleteCustomerInfoService(DeleteCustomerInfoEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/DeleteCustomerInfo',DeleteCustomerInfoEntityObject)
    }
    async ImportCustomerService(ImportCustomerDataEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/ImportCustomerData',ImportCustomerDataEntityObject)
    }
}
