import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
import { PODetailsInfoEntityObject,
    CancelPOEntityObject,
    DeleteMaterialDetailsEntityObject
} from "./PODetailsUtils";

export class PODetailsService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    ////Header Details
    async getPOHeaderDetailsService (POHeaderDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/GetPOHeaderDetails',POHeaderDetailsEntityObject)
    } 
    async SaveUpdateInwardHeaderDataService (SaveUpadteInwardHeaderDataEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/UpsertPOHeaderData',SaveUpadteInwardHeaderDataEntityObject)
    }

    ///Get Materials Details List{pannel 2/ table 1}
    async getPOMaterialDetailsListService (POMaterialDetailsListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/GetPOMaterialDetailsList',POMaterialDetailsListEntityObject)
    }

    /// Get Supplier Invoice Details List{pannel 3/ table 1}
    async getSupplierInvoiceDetailsListService (SupplierInvoiceDetailsEntityObject:any) {
         
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/GetSupplierInvoice',SupplierInvoiceDetailsEntityObject)
    }
    async CancelPOService (CancelPOEntityObject:CancelPOEntityObject) {
         return await this.Service.post("",'POSO/CancelPO',CancelPOEntityObject)
    }
    ///Get Open PopUp Materials Details List{Pannel 2/ table 2/ Invoice Pop Up }
    async getSupplierInvoiceMaterialListByPOIdService(SupplierInvoiceMaterialListByPOIdEntityObject:any){
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/GetSku_SupplerInvoiceDetails',SupplierInvoiceMaterialListByPOIdEntityObject)
    }

    // save and update { panel 2 / invoice pop up / edit table row   
    async SaveUpdateMaterialDetailsSupplierInvoiceService(PopUpSaveUpdateSupplierInvoiceDetailsEntityObject:any){
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/UpsertSku_SupplerInvoiceDetails',PopUpSaveUpdateSupplierInvoiceDetailsEntityObject)
    }
    // panel 2  table delete
    // async DeleteMaterialDetailsService(DeleteMaterialDetailsEntityObject:DeleteMaterialDetailsEntityObject){
         
    //     return await this.Service.post(SIMPOLO_END_POINT,'Orders/DeleteSku_SupplerInvoiceDetails',DeleteMaterialDetailsEntityObject)
    // }
    // panel 2 popup table delete
    async DeleteSupplierInvoiceService_P2(DeleteSupplierInvoiceEntityObject_SID:any){
         
        return await this.Service.post(SIMPOLO_END_POINT, 'POSO/DeleteSku_SupplerInvoiceDetails',DeleteSupplierInvoiceEntityObject_SID)
    }
    // panel 2 excel download
    async getPOMaterialDetailsExcelService(ExcelDownloadEntityObject:any){
         
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/DownloadASNIO',ExcelDownloadEntityObject)
    }
    
    // panel 3 delete suppier invoice table
    async DeleteSupplierInvoiceService(DeleteSupplierInvoiceEntityObject:any){
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/DeleteSupplierInvoice',DeleteSupplierInvoiceEntityObject)
    }
    async ImportASNCheckMandatory(ImportASNCheckMandatory:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/ImportASNCheckMandatory',ImportASNCheckMandatory)
    }
    // Panel 2 Add & update material details Pop Up service
    async SaveUpdateMaterialDetailsService(SaveUpdateMaterialDetailsEntityObject:any){
        // 
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/SavePOMaterialDetailsData',SaveUpdateMaterialDetailsEntityObject)
    }
    // Panel 3 Add & update supplier invoice material details Pop Up service
    async SaveUpdateSupplierInvoiceDetailsService(SaveUpdateSupplierInvoiceDetailsEntityObject:any){
        // 
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/UpsertSupplierInvoice',SaveUpdateSupplierInvoiceDetailsEntityObject)
    }
    // panel 3 Import ASN
    async ImportASNService(ImportASNEntityObject:PODetailsInfoEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/ImportASNIO',ImportASNEntityObject)
    }

    async POPDFDataService(ImportASNEntityObject:any) {
         return await this.Service.post("",'InwardOrders/POPDFData',ImportASNEntityObject)
    }
}
