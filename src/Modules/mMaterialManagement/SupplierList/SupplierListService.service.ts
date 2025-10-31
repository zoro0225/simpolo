import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';

import { Service } from './../../../common/axiosSetup';
import { SupplierListEntityObject, ImportSupplierDataEntityObject,DeleteSupplierEntityObject } from './SupplierListUtils'

export class SupplierListService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getSupplierListService (SupplierListEntityObject:SupplierListEntityObject) {
         
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/GetSupplierList',SupplierListEntityObject)
    }
    async ImportSupplierService(DeleteCustomerInfoEntityObject:ImportSupplierDataEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/ImportSupplierData',DeleteCustomerInfoEntityObject)
    }
    async DeleteSupplierService(DeleteSupplierEntityObject:DeleteSupplierEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/DeleteSupplier',DeleteSupplierEntityObject)
    }
}