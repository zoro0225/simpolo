import { SIMPOLO_END_POINT }from './../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';
import { LoadTPLActivityDetailsEntityObject } from './3PLActivityDetails';
import { PickandChcekEntityObject, pickedandCheckedByEntityObject, PickStorEntityObject } from './Pick&CheckandPGI';

export class OutboundDetailsService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    ///panel 1
    async getInitiateOutboundDeliveryService(InitiateOutboundDeliveryEntityObject: PickandChcekEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/GetInitiateOutboundDelivery', InitiateOutboundDeliveryEntityObject)
    }
    async UpdateOutBoundDeliveryService(UpdateOutboundDeliveryEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/UpsertUpdateDelivery', UpdateOutboundDeliveryEntityObject)
    }
    //panel 2
    async getSONumbersService(DeliveryDocumentSONumbersEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/LoadSONumbers', DeliveryDocumentSONumbersEntityObject)
    }
    async getCustomerPONumberService(CustomerPONumbersEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/LoadCustomerPONumbers', CustomerPONumbersEntityObject)
    }
    async getInvoiceNumberService(InvoiceNumbersEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCusPOInvoiceNoList', InvoiceNumbersEntityObject)
    }
    async getDeliveryDocumentLineItemsService(DeliveryDocumentLineItemsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/GetSOLineItems', DeliveryDocumentLineItemsEntityObject)
    }
    async UpdateDeliveryDocumentLineItemsService(UpdateDeliveryDocumentLineItemsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/UpsertDDLineItems', UpdateDeliveryDocumentLineItemsEntityObject)
    }
    async DeleteDeliveryDocumentLineItemsService(DeleteDeliveryDocumentLineItemsEntityObject: any) {
        return await this.Service.post("", 'OutBoundDetails/DeleteDeliveryDocumentLineItems', DeleteDeliveryDocumentLineItemsEntityObject)
    }
    //panel 3
    async GetPickStoreService(GetPickStoreEntityObject: PickStorEntityObject) {
        return await this.Service.autocomplete("", 'OutBoundDetails/GetPickStore', GetPickStoreEntityObject)
    }
    async LoadPickedandCheckedBy(LoadPickedandCheckedByEntityObject: pickedandCheckedByEntityObject) {
        return await this.Service.autocomplete("", 'OutBoundDetails/LoadPickedandCheckedBy', LoadPickedandCheckedByEntityObject)
    }
    async GetPendingGoodsOutListService(PickStorEntityObject: PickStorEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT, 'OutBound/GetPendingGoodsOutList', PickStorEntityObject)
    }
    async UpdateSendtoPIGService(UpdateSendtoPIGEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/UpsertUpdatePGI', UpdateSendtoPIGEntityObject)
    }
    async WOComponentService(WOComponentEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/WOComponentIssue_GetList', WOComponentEntityObject)
    }
    async InitiateWOComponentService(InitiateWOComponentEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/WOComponent_Initiate', InitiateWOComponentEntityObject)
    }
    // panel 4
    async TariffSubGroupService(Load3PLTariffSubGroupEntityObject: any) {
        return await this.Service.autocomplete("", 'OutBoundDetails/Load3PLTariffSubGroup', Load3PLTariffSubGroupEntityObject)
    }
    async Load3PLTariffService(Load3PLTariffEntityObject: any) {
        return await this.Service.autocomplete("", 'OutBoundDetails/Load3PLTariff', Load3PLTariffEntityObject)
    }
    async LoadTPLActivityDetailService(LoadTPLActivityDetailEntityObject: LoadTPLActivityDetailsEntityObject) {
        return await this.Service.post("", 'OutBoundDetails/LoadTPLActivityDetail', LoadTPLActivityDetailEntityObject)
    }
    async updateTPLActivityDetailService(UpdateTPLActivityDetailEntityObject: any) {
        return await this.Service.post("", 'OutBoundDetails/UpdateTPLActivityDetails', UpdateTPLActivityDetailEntityObject)
    }
    async Delete3plPLActivityDetailsService(Delete3plPLActivityDetailsEntityObject: any) {
        return await this.Service.post("", 'OutBoundDetails/Delete3plPLActivityDetails', Delete3plPLActivityDetailsEntityObject)
    }
    // ------------  panel-5----------------
    async LoadDeliveryPackSlip(LoadDeliveryPackSlipEntityObject: any) {
        return await this.Service.post("", 'OutBoundDetails/UpdateTPLActivityDetails', LoadDeliveryPackSlipEntityObject)
    }
    async LoadPackageConditions(LoadPackageConditionsipEntityObject: any) {
        return await this.Service.autocomplete("", 'OutBoundDetails/LoadPackageConditions', LoadPackageConditionsipEntityObject)
    }
    async GetDeliverypackslipService(GetDeliverypackslipEntityObject: any) {
        return await this.Service.post("", 'OutBoundDetails/GetDeliverypackslip', GetDeliverypackslipEntityObject)
    }
    async SaveDeliveryPackSlipService(SaveDeliveryPackSlipServiceEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/UpsertPackingSlipNumber', SaveDeliveryPackSlipServiceEntityObject)
    }
    async LoadHandlingTypeService(LoadHandlingTypeEntityObject: any) {
        return await this.Service.autocomplete("", 'OutBoundDetails/LoadHandlingTypes', LoadHandlingTypeEntityObject)
    }
    async UoMService(UoMEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Outbound/LoadUOMs', UoMEntityObject)
    }
    async LoadPSNMaterialItemservice(LoadPSNMaterialItemsEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Outbound/LoadPSNMaterialItems', LoadPSNMaterialItemsEntityObject)
    }
    async UpsertPackingSlipAddMaterialInfoservice(UpsertPackingSlipAddMaterialInfoEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/UpsertPackingSlipAddMaterialInfo', UpsertPackingSlipAddMaterialInfoEntityObject)
    }
    async DeletePSNservice(DeletePSNEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/DeletePSNMaterialItems', DeletePSNEntityObject)
    }
    async GetPSNmaterialDetailsservice(GetPSNmaterialDetails: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/GetPSNMaterialDetails', GetPSNmaterialDetails)
    }
    async GetGenerateDeliveryPackSlipservice(GenerateDeliveryPackSlipEntitiyObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/GenerateDeliveryPackSlip', GenerateDeliveryPackSlipEntitiyObject)
    }
    async DeletePSNItemservice(DeletePSNItemEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/DeletePSNMaterialitemDetail', DeletePSNItemEntityObject)
    }
    async UpdateDeliveryPackSlipservice(UpdateDeliveryPackSlipEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/UpdatePackingSlipInformation', UpdateDeliveryPackSlipEntityObject)
    }
    async GetDeliveryPackSlipDataservice(UpdateDeliveryPackSlipEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/GetPackingSlipNumberData', UpdateDeliveryPackSlipEntityObject)
    }
    async GeteDeliveryPackSlipDataAfterUpdatservice(GeteDeliveryPackSlipDataAfterUpdatEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/GetPackingSlipData', GeteDeliveryPackSlipDataAfterUpdatEntityObject)
    }
    // ----------------- panel 6 ---------------------
    async LoadInstructionModservice(LoadInstructionModEntityObject: any) {
        return await this.Service.autocomplete("", 'OutBoundDetails/LoadInstructionMode', LoadInstructionModEntityObject)
    }
    async LoaddeliverdBYModservice(LoaddeliverdBYEntityObject: any) {
        return await this.Service.autocomplete("", 'OutBoundDetails/LoaddeliverdBY', LoaddeliverdBYEntityObject)
    }
    async updatedeliverdBYModservice(updatedeliverdBYModEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/UpdateDeliveryDetails', updatedeliverdBYModEntityObject)
    }
    async GetDeliveryDetailsService(DeliveryDetailsEntityobject: any) {
        return await this.Service.post("", 'OutBoundDetails/GetOBDDeliveryDetails', DeliveryDetailsEntityobject)
    }
    async GetOBDDeliveryPackSlipPrint(DeliveryDetailsEntityobject: any) {
        return await this.Service.post("", 'OutBoundDetails/GetOBDDeliveryPackSlipPrint', DeliveryDetailsEntityobject)
    }
    //Dock
    async GetReceivingDockService(GetReceivingDockDataEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'OutBound/GetDockManagementData', GetReceivingDockDataEntityObject)
    }
    async SaveUpdateReceivingDockService(SaveUpdateReceivingDockData: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'OutBound/UpsertDockManagementData', SaveUpdateReceivingDockData)
    }
    async DeleteReceivingDockService(DeleteReceivingDockEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'OutBound/DeleteReceivingDockManagementData', DeleteReceivingDockEntityObject)
    }
}

