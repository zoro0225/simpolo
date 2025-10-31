import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
import { CancelSOEntityObject } from './SalesOrderInfoUtils'

export class SalesOrderInfoService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    //panel 1
    async getOutwardOrderHeaderDetailsService (OutwardOrderHeaderDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/GetSOHeaderDetails',OutwardOrderHeaderDetailsEntityObject)
    }
    async SaveUpdateOutwardOrderHeaderService (SaveUpdateOutwardOrderHeaderEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/UpsertSOHeaderDetails',SaveUpdateOutwardOrderHeaderEntityObject)
    }
    async CancleSOService(CancelSOEntityObject:CancelSOEntityObject) {
        return await this.Service.post("",'OutwardOrders/CancelSO',CancelSOEntityObject)
    }
    //panel 2
    async getCustomerIndentDetailsService (CustomerIndentEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/GetCustomerPODetailsList',CustomerIndentEntityObject)
    }
    async SaveUpdateCustomerDetailsService (CustomerDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/UpsertCustomerPO',CustomerDetailsEntityObject)
    }
    async DeleteCustomerIndentDetailsService (DeleteCustomerIndentEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/DeleteCustomerPO',DeleteCustomerIndentEntityObject)
    }
    //panel 3
    async getMaterialDetailsService (MaterialDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/GetMaterialSODetailsList',MaterialDetailsEntityObject)
    }
    async DeleteMaterialDetailsService (DeleteMaterialDetailsEntityObject:any) {
        return await this.Service.post("",'OutwardOrders/DeleteMaterialetails',DeleteMaterialDetailsEntityObject)
    }
    async SaveUpdateMaterialDetailsService (MaterialDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/UpsertMaterialSODetails',MaterialDetailsEntityObject)
    }
    async GetCustomerDetailsOnSelectService (CustomerEntityObject:any) {
        return await this.Service.post("",'OutwardOrders/GetCustomerData',CustomerEntityObject)
    }
    async UpdateSLOCinSKUDetailsPanelService(UpdateSLOCEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'POSO/SODetails_UpdateStorageLoaction', UpdateSLOCEntityObject)
    }
}
