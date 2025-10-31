import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class InternalTransferRequestService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getTransferHeaderDetailsService(TransferHeaderDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/GetInternalTransferHeader', TransferHeaderDetailsEntityObject)
    }
    async SaveUpdateTransferHeaderService(SaveUpdateTransferHeaderEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/UpsertInternalTransferHeader', SaveUpdateTransferHeaderEntityObject)
    }
    async DeleteTransferDetailsService(DeleteTransferDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/DeleteInternalTransferDetails', DeleteTransferDetailsEntityObject)
    }
    async GetTransferDetailsByIdService(TransferDetailsByIdEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/GetInternalTransferDetails', TransferDetailsByIdEntityObject)
    }
    async SaveUpdateTransferDetailsService(SaveUpdateTransferDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/UpsertInternalTransferDetails', SaveUpdateTransferDetailsEntityObject)
    }
    async SaveUpdateTransferExpiryDateDetailsService(SaveUpdateTransferDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/UpsertBinToBinTransferItem', SaveUpdateTransferDetailsEntityObject)
    }
    async AvaliableQuantityService(AvaliableQuantityEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'HouseKeeping/GetAvailableQty', AvaliableQuantityEntityObject)
    }
    async TransferApproveOrRejectService(TransferApproveOrRejectObj: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/ApprovedBatchGradeTransfers', TransferApproveOrRejectObj)
    }
}