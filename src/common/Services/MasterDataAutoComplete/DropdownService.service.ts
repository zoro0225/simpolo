
import { Service } from '../../axiosSetup';
import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';

export class DropdownService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetTenentDataByCategoryService(GetTenentDataByCategoryEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetTenantDropdown_Account', GetTenentDataByCategoryEntityObject)
    }
    async GetSKUDataByCategoryService(GetSKUDataByCategoryEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMCodesList', GetSKUDataByCategoryEntityObject)
    }
}