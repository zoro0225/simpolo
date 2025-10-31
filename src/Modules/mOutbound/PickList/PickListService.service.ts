import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class PickListService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getGroupOBDService(GroupOBDEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'GroupOBD/GetGroupOBDNumber', GroupOBDEntityObject)
    }

    async getPickListService(PickListEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/GetPickingListDetails', PickListEntityObject)
    }

    async getReleaseVLPDItemsService(VLPDReleaseItemsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/VLPDReleaseItems', VLPDReleaseItemsEntityObject)
    }

    async getViewPickListService(ViewPickListEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/VLPDViewPickList', ViewPickListEntityObject)
    }
    async getPendingSKUListService(PendingSKUListEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/GetPendingSKUList', PendingSKUListEntityObject)
    }

    async getVerifyPickListService(VerifyPickListEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/VerifyPopUp', VerifyPickListEntityObject)
    }

    async getUpdateViewPickListService(UpdatePickListEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/UpdateOBDQty', UpdatePickListEntityObject)
    }
    async getVLPDBatchPickListService(VLPDBatchPickListEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/GetVLPDPickingByGroupOBDNumber', VLPDBatchPickListEntityObject)
    }

    async getVLPDBatchPickListModalService(ViewPickListModalEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/GetVLPDPickingItem', ViewPickListModalEntityObject)
    }

    async getIntermediateContainerService(IntermediateContainerEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'GroupOBD/GetCartonDetails', IntermediateContainerEntityObject)
    }

    async getGroupOBDDetailsPopUpService(GroupOBDdetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/GetGroupOBDPopupDetails', GroupOBDdetailsEntityObject)
    }
    async getDownloadPDFService(DownloadPDFEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/VLPDDeliveryNoteDetails', DownloadPDFEntityObject)
    }
    async VLPDRegenerateService(VLPDRegenerateEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/VLPDRegenerateReleaseItems', VLPDRegenerateEntityObject)
    }
    async getReservedSKUListService(ReservedSKUListEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/GetReservedSKUList', ReservedSKUListEntityObject)
    }
    async getViewPickListSummerizeService(ViewPickListSummerizeEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/VLPDViewPickListSummarize', ViewPickListSummerizeEntityObject)
    }
    async DeleteVLPDOBDService(DeleteVLPDOBDEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/DeleteVLPDOBD', DeleteVLPDOBDEntityObject)
    }
    async AddVLPDOBDService(SaveVLPDOBDEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/AddVLPDOBD', SaveVLPDOBDEntityObject)
    }
}