import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';
import { TenantEntityObject,SupplierEntityObject } from './MaterialMasterUtils'

export class MaterialMasterService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getMaterialMasterService(MaterialMasterEntityObject: any) {
        // 
        return await this.Service.post(SIMPOLO_END_POINT, 'ItemMaster/GetMaterialList', MaterialMasterEntityObject)
    }
    async getTenantService(TenantEntityObject: TenantEntityObject) {
        // 
        return await this.Service.autocomplete("", 'ItemMaster/GetTenantData', TenantEntityObject)
    }
    async getSupplierService(SupplierEntityObject: SupplierEntityObject) {
         
        return await this.Service.autocomplete("", 'ItemMaster/GetSupplierData', SupplierEntityObject)
    }
    async getMaterialDataService(MaterialDataEntityObject: any) {
        // 
        return await this.Service.autocomplete("", 'ItemMaster/GetMaterialData', MaterialDataEntityObject)
    }
    async getMaterialTypeDataService(MaterialTypeDataEntityObject: any) {
        // 
        return await this.Service.autocomplete("", 'ItemMaster/GetMaterialTypeData', MaterialTypeDataEntityObject)
    }
    async getMaterialGroupService (MaterialGroupEntityObject:any) {
        return await this.Service.autocomplete("",'ItemMaster/GetMaterialGroup',MaterialGroupEntityObject)
    }
    async getStorageConditionService (StorageConditionEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/GetStorageConditions',StorageConditionEntityObject)
    }
     async getCategoryService (CategoryEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/GetCategory',CategoryEntityObject)
    }
    async getIndustriesService (IndustriesEntityObject:any){
        return await this.Service.autocomplete(SIMPOLO_END_POINT,'Common/GetIndustries',IndustriesEntityObject)
    }
    async getSuppliersService (SuppliersEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/GetSuppliers',SuppliersEntityObject)
    }
    async getItemSuppliersService (SuppliersEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/getItemSuppliers',SuppliersEntityObject)
    }
    async getMeasurementTypesService (MeasurementTypesEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/GetMeasurementTypes',MeasurementTypesEntityObject)
    }
    async getCurrencyService (CurrencyEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/GetCurrency',CurrencyEntityObject)
    }
    async getUoMTypesService (UoMTypesEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/GetUoMTypes',UoMTypesEntityObject)
    }
    async getUoMService (UoMEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/GetUoM',UoMEntityObject)
    }
    async getParametersService (ParametersEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/GetParameters',ParametersEntityObject)
    }
    async getBinsService (BinsEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/GetBins',BinsEntityObject)
    }
    async getWarehousesService (WarehousesEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/GetWarehouses',WarehousesEntityObject)
    }
    async getAttachmentTypesService (AttachmentTypesEntityObject:any){
        return await this.Service.autocomplete("",'ItemMaster/GetAttachmentTypes',AttachmentTypesEntityObject)
    }
    async UploadExcelService(UploadExcelEntityObject:any){
         
        return await this.Service.post(SIMPOLO_END_POINT,'ItemMaster/ItemMasterImportExcel',UploadExcelEntityObject)
    }
    async PrintService(PrintEnityObject:any){
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/ItemMaster_Print',PrintEnityObject)
    }
}