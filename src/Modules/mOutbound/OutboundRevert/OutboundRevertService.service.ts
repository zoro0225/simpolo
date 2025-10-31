import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class OutboundRevertService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getOBDRevertListService (OBDRevertListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'OutBound/GetOBDRevertList',OBDRevertListEntityObject)
    }
    //revert Picking Button / revert OBD Button / Revert PGI
    async getSetRevertOBDService (SetRevertOBDEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'OutBound/SetOBDRevert',SetRevertOBDEntityObject)
     }
     async getPickingRevertDataService (PickingRevertDataEntityObject:any) {
         return await this.Service.post(SIMPOLO_END_POINT,'OutBound/GetPickingRevertData',PickingRevertDataEntityObject)
     }
     async getOBDLinePickRevertService (OBDLinePickRevertEntityObject:any) {
         return await this.Service.post(SIMPOLO_END_POINT,'OutBound/OBDLinePickRevert',OBDLinePickRevertEntityObject)
     }
}