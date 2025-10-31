import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class FastMovingLocsTransferService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getFastMovingLocsTransferService(FastMovingLocsTransferEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/GetFastMovingLocsTransferList', FastMovingLocsTransferEntityObject)
    }
    async SaveUpdateTransferBintoBinDetailsService(SaveUpdateTransferDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Orders/InitiateToInProcess', SaveUpdateTransferDetailsEntityObject)
    }
    async DeleteFastMovingLocsTransferService(DeleteFastMovingLocsTransferEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/DeleteFastMovingLocsTransfer', DeleteFastMovingLocsTransferEntityObject)
    }
    async getMaterialPickListService(MaterialPickListEntityObj:any){
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/GetInternalTransferDetails_VLPD', MaterialPickListEntityObj)
    }
    async ReInitiateTransferDetailsService(ReInitiateTransferDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/RepostMaterialDetails_SAP', ReInitiateTransferDetailsEntityObject)
    }
}