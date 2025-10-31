import { Service } from "../../../common/axiosSetup";
import { SIMPOLO_END_POINT } from "./../../../Auth/Api/Endpoint"
export class ItemMasterRequestService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    ///Get for all panels data
    async getMaterialParameterAutoCompleteService (MaterialParameterEntityObject:any) {
        return await this.Service.autocomplete( SIMPOLO_END_POINT,'ItemMaster/GetItemMasterAutocompletes',MaterialParameterEntityObject)
    }
    async getMaterialParameterService (MaterialParameterEntityObject:any) {
        return await this.Service.post( SIMPOLO_END_POINT,'ItemMaster/GETMaterailParametersInfo',MaterialParameterEntityObject)
    }
    // //load for all panels data
    async LoadBasicMaterialCheckBoxDataService (LoadCheckboxDataEntityObject:any) {
        return await this.Service.post( SIMPOLO_END_POINT,'POSO/Getmspscheckboxs',LoadCheckboxDataEntityObject)
    }
    async SaveUpdateBasicMaterialDetailsService (SaveUpdateBasicMaterialDetailsEntityObject:any) {
        return await this.Service.post( SIMPOLO_END_POINT,'ItemMaster/UpsertItemMasterBasicDetails',SaveUpdateBasicMaterialDetailsEntityObject)
    }
    async SaveUpdateCopyMaterialDetailsService (SaveUpdateBasicMaterialDetailsEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/CopyMaterialDetails',SaveUpdateBasicMaterialDetailsEntityObject)
    }
    // panel 1 Save Update Check Box Service
    async SaveUpdateCheckBoxService (SaveUpdateCheckBoxEntityObject:any) {
        return await this.Service.post( SIMPOLO_END_POINT,'ItemMaster/SETMsps',SaveUpdateCheckBoxEntityObject)
    }
    async SaveUpdateUoMConfigurationService (SaveUpdateUoMConfigurationEntityObject:any) {
        return await this.Service.post( SIMPOLO_END_POINT,'ItemMaster/UpsertUoMInfo',SaveUpdateUoMConfigurationEntityObject)
    }
    async DeleteUoMConfigurationService (DeleteUoMConfigurationEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/DeleteUoM',DeleteUoMConfigurationEntityObject)
    }
    async GetFromMeasurementListService (GetFromMeasurementListEntityObject:any) {
        // 
        return await this.Service.autocomplete( "",'ItemMaster/GetFromMeasurementList',GetFromMeasurementListEntityObject)
    }
    async GetUOMConverstionService (GetUOMConverstionEntityObject:any) {
        // 
        return await this.Service.autocomplete( "",'ItemMaster/GetUOMConverstion',GetUOMConverstionEntityObject)
    }
    async CheckSKUExistOrNotervice(CheckSKUExistOrNotEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'ItemMaster/Check_MCodeExists', CheckSKUExistOrNotEntityObject)
    }
    
    
    //panel -2
    async GetExtendedAttributesOnLoadService (GetExtendedAttributes:any) {
        // 
        return await this.Service.post( "",'ItemMaster/GetExtendedAttributes',GetExtendedAttributes)
    }
    async GetExtendedAttributesService (GetExtendedAttributes:any) {
        // 
        return await this.Service.post( SIMPOLO_END_POINT,'Common/GetIndustryMaterialAttributes',GetExtendedAttributes)
    }
    async UpdateExtendedAttributesServices (UpdateExtendedAttributesEntityObject:any) {
        // 
        return await this.Service.post( "",'ItemMaster/UpsertIndustryAttributes',UpdateExtendedAttributesEntityObject)
    }
    //panel 4 supplier Detials

    async SaveUpdateSupplierDetailsService (SaveUpdateSupplierDetailsEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/SaveUpdateSupplierDetails',SaveUpdateSupplierDetailsEntityObject)
    }
    async DeleteSupplierDetailsService (DeleteSupplierDetailsEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/DeleteSupplierDetails',DeleteSupplierDetailsEntityObject)
    }
    // panel 6 Inward inspection

    async MCodeAvailabilityService (MCodeAvailabilityEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/GetMCodeAvailability',MCodeAvailabilityEntityObject)
    }
    async SaveUpdateQCService (SaveUpdateQCEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/SaveUpdateQC',SaveUpdateQCEntityObject)
    }
    async DeleteQCService (DeleteQCEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/DeleteQC',DeleteQCEntityObject)
    }
    // panel 7 Replishment

    async SaveUpdateReplenishmentService (SaveUpdateReplenishmentEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/SaveUpdateReplenishment',SaveUpdateReplenishmentEntityObject)
    }
    async DeleteReplenishmentService (SaveUpdateReplenishmentEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/SaveUpdateQC',SaveUpdateReplenishmentEntityObject)
    }
    async SaveUpdateBinReplenishmentService (SaveUpdateBasicMaterialDetailsEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/SaveUpdateBinReplenishment',SaveUpdateBasicMaterialDetailsEntityObject)
    }
    async SaveUpdateMaterialReplenishmentService (SaveUpdateBasicMaterialDetailsEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/SaveUpdateMaterialReplenishment',SaveUpdateBasicMaterialDetailsEntityObject)
    }
     // panel 8 Item Picture
     async SaveItemPictureService (ItemPictureEntityobject:any) {
         return await this.Service.post(SIMPOLO_END_POINT,'ItemMaster/UpsertItemPictureDetails',ItemPictureEntityobject)
    }
    
    // panel 9 Supplier Attachment
    async  GetSupplierAttachmentService (GetSupplierAttachmentEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/getItemSuppliersDocuments',GetSupplierAttachmentEntityObject)
    }
    async  SupplierAttachmentService (SupplierAttachmentEntityobject:any) {
        return await this.Service.post( "",'ItemMaster/SaveItemSuppliersDocuments',SupplierAttachmentEntityobject)
    }
   
    // panel - 10
    async GetMaterialPreferenceService (SaveMaterialPreferenceEntityObject:any) {
        return await this.Service.post( "",'ItemMaster/GetPreferences',SaveMaterialPreferenceEntityObject)
    }
    async SaveUpdateMaterialPreferencesService (SaveMaterialPreferenceEntityObject:any){
        return await this.Service.post("",'ItemMaster/SaveUpdateMaterialPreferences',SaveMaterialPreferenceEntityObject)
    }
    async GetItemPictureService(GetItemPictureEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'ItemMaster/GetItemPictureDetails', GetItemPictureEntityObject)
    }
    
}

