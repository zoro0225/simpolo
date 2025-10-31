import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';
import { DeleteCustomerInputmodelEntityObject,
    SaveCustomerInputModelEntityObject
} from './CustomerUtils'
export class CustomerService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    
    async getTenantService (CustomerListEntityObject:any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT,'MasterData/GetCustomerInfo',CustomerListEntityObject)
    }
    async SaveUpdateCustomerService(SaveUpdateCustomerInfoEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/UpsertCustomer',SaveUpdateCustomerInfoEntityObject)
    }
    async SaveCustomerInputmodelService(CustomerInputmodelEntityObject:SaveCustomerInputModelEntityObject){
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/SaveCustomerAddressInputModel',CustomerInputmodelEntityObject)
    }
    async DeleteCustomerInputmodelService(DeleteCustomerInputmodelEntityObject:DeleteCustomerInputmodelEntityObject){
        return await this.Service.post("",'Customer/DeleteCustomerAddressInfo',DeleteCustomerInputmodelEntityObject)
    }
    async getCustomerService(getCustomerEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'MasterData/GetCustomerInfo', getCustomerEntityObject)
    }
}
