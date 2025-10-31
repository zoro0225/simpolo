import { SIMPOLO_END_POINT } from './../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';
import { InboundBasicDataEntityObject } from './InboundDetailsUtils'

export class InboundDetailsService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    // panel 1
    async getIbBasicDataService(BasicDataEntityObject: InboundBasicDataEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/GetInboundDetails', BasicDataEntityObject)
    }
    async SaveUpdateIBBasicDataService(SaveUpdateIBBasicDataEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/UpsertInboundBasicData', SaveUpdateIBBasicDataEntityObject)
    }
    // panel 2
    async getInwardOrderInvoiceDetailsService(InwardOrderInvoiceDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/GetInBoundPOInvoiceDetails', InwardOrderInvoiceDetailsEntityObject)
    }
    // panel 3
    async getASNDataDetailsService(ASNDataDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/GetASNDetails', ASNDataDetailsEntityObject)
    }
    async CheckConditionsWhenAddOrderService(CheckConditionsWhenAddOrderEntityObject: any) {         
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/AddOrderOrInvoiceItems', CheckConditionsWhenAddOrderEntityObject)
    }
    async SaveUpdateInwardOrderInvoiceDetailsService(SaveUpdateInwardOrderInvoiceDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/UpsertInBoundPOInvoiceDetails', SaveUpdateInwardOrderInvoiceDetailsEntityObject)
    }
    async DeleteInwardOrderInvoiceDetailsService(DeleteInwardOrderInvoiceDetailsEntityObject: any) {
        return await this.Service.post("", 'NewBound/DeleteInBoundPOInvoiceDetails', DeleteInwardOrderInvoiceDetailsEntityObject)
    }
    //panel 4 Shipment Expected Details Update
    async UpdateShipmentexpecteddetailsService(UpdateShipmentexpecteddetailsEntityObject: any) {
         
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/UpdateShipmentExpectedDetails', UpdateShipmentexpecteddetailsEntityObject)
    }
    // panel 5 Receiving Dock Data
    async ReceivingDockService(ReceivingDockEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/GetReceivingDockManagementDetails', ReceivingDockEntityObject)
    }
    async SaveUpdateReceivingDockService(SaveUpdateReceivingDockEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/UpsertReceivingDockManagement', SaveUpdateReceivingDockEntityObject)
    }
    async DeleteReceivingDockService(DeleteReceivingDockEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/DeleteReceivingDockManagementDetails', DeleteReceivingDockEntityObject)
    }
    async SaveInwardTypeService(SaveInwardTypeentityObj: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/UpsertShipmentDetailsBasedonInwardType', SaveInwardTypeentityObj)
    }
    //panel 5 3PL Shipment Initiation
    async Get3PLShipmentInitiationDetailsService(TPLInitiateDetailsEntityObject: any) {         
        return await this.Service.post("", 'NewBound/Get3PLShipmentInitiationDetails', TPLInitiateDetailsEntityObject)
    }
    async SaveUpdate3PLShipmentInitiationDetailsService(SaveUpdateTPLInitiateDetailsEntityObject: any) {        
        return await this.Service.post("", 'NewBound/SaveUpdate3PLShipmentInitiationDetails', SaveUpdateTPLInitiateDetailsEntityObject)
    }
    async Delete3PLShipmentInitiationDetailsService(DeleteTPLInitiateDetailsEntityObject: any) {         
        return await this.Service.post("", 'NewBound/delete3PLShipmentInitiationDetails', DeleteTPLInitiateDetailsEntityObject)
    }
    //panel 6 Shipment Received 
    async ShipmentReceivedDetailsService(ShipmentReceivedDetailsEntityObject: any) {         
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/Get_ShipmentReceivedDetails', ShipmentReceivedDetailsEntityObject)
    }
    async SaveUpdateShipmentReceivedDetailsService(SaveUpdateShipmentReceivedDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/ShipmentReceivedDetails', SaveUpdateShipmentReceivedDetailsEntityObject)
    }
    async BlockUnBlockStockService(BloackEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/UNBLOCKPGRInbound', BloackEntityObject)
    }
    //panel 7 3PL Shipment Details
    async GetTPLShipmentReceivedDetailsService(TPLReceivedDetailsEntityObject: any) {        
        return await this.Service.post("", 'NewBound/Get3PLShipmentReceivingDetails', TPLReceivedDetailsEntityObject)
    }
    async SaveUpdateTPLShipmentReceivedDetailsService(SaveUpdateTPLReceivedDetailsEntityObject: any) {
        return await this.Service.post("", 'NewBound/Get3PLShipmentReceivingDetails', SaveUpdateTPLReceivedDetailsEntityObject)
    }
    async Delete3PLShipmentReceivedDetailsService(DeleteTPLInitiateDetailsEntityObject: any) {
        return await this.Service.post("", 'NewBound/delete3PLShipmentReceivingDetails', DeleteTPLInitiateDetailsEntityObject)
    }
    //panel 7 GRn Details
    async GetGRNDetailsService(GRNDetailsEntityObject: any) {        
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/GetGRNUpdateDetails', GRNDetailsEntityObject)
    }
    async FetchDataInGRNDetailsService(FetchDataInGRNDetailsEntityObject: any) {        
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/FetchGRNDataForInbound', FetchDataInGRNDetailsEntityObject)
    }
    async CreateGRNDetailsService(FetchDataInGRNDetailsEntityObject: any) {        
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/CheckIsShortGRN', FetchDataInGRNDetailsEntityObject)
    }
    async CreateGRNDetailsSAPService(obj: any) {       
        return await this.Service.get('', `Inbound/GetGRNXMLData?InboundId=${obj.InboundId}&&PONumber=${obj.PONumber}&&InvoiceNumber=${obj.InvoiceNumber}&&InboundType=${obj.InboundType}&&Remarks=${obj.Remarks}`)
    }
    //panel 8 Discrepancy
    async GetDiscrepancyDataService(DiscrepancyDataEntityObject: any) {        
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/GetDiscrepancyLineItems_PageLoad', DiscrepancyDataEntityObject)
    }
    async GetDiscrepancyDetailsService(DiscrepancyDataEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/GetDiscrepancyDetails', DiscrepancyDataEntityObject)
    }
    async SaveDiscrepancyPopUpDataService(DiscrepancyDataEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/UpsertDiscrepancyDetails', DiscrepancyDataEntityObject)
    }
    async SaveDiscrepancyDataService(SaveDiscrepancyDataEntityObject: any) {       
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/SaveDiscrepancyDetails', SaveDiscrepancyDataEntityObject)
    }
    async SaveUpdateDiscrepancyDetailsService(SaveUpdateDiscrepancyDetailsEntityObject: any) {        
        return await this.Service.post("", 'NewBound/SaveupdateDiscrepancyDetails', SaveUpdateDiscrepancyDetailsEntityObject)
    }
    async DeleteDiscrepancy(DeleteDiscrepancEntityObject: any) {        
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/DeleteDiscrepancyDetails', DeleteDiscrepancEntityObject)
    }
    //panel 10 Shipment Verification
    async GetShipmentVerificationDataService(VerificationDataEntityObject: any) {        
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/GetShipmentVerificationDetails', VerificationDataEntityObject)
    }
    async UpdateShipmentVerificationService(UpdateShipmentVerificationEntityObject: any) {        
        return await this.Service.post(SIMPOLO_END_POINT, 'Inbound/UpdateShipmentVerificationDetails', UpdateShipmentVerificationEntityObject)
    }
    async AddUserListService (UserEntityObject:any) {      
        return await this.Service.post("",'NewBound/UpsertInboundUser',UserEntityObject)
    }
    async GetInboundUser (InboundUserEntityObject:any) {      
        return await this.Service.post("",'NewBound/GetInboundUser',InboundUserEntityObject)
    }
    async CreateGRNDetailsQADService(CreateGRNDetailsQADEntityObject: any) {
        return await this.Service.CreateGRNDetailsQADServicepost(SIMPOLO_END_POINT, 'Inbound/CreateGRNEntryAndPostDatatoSAP', CreateGRNDetailsQADEntityObject)
    }
}