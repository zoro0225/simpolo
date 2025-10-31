import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
import { GetContainerDataEntityObject } from './ContainerManagementUtils'

export class ContainerManagementService {
    Service: Service
    constructor(){
        this.Service = new Service();
    }
    async GetContainerDataService(GetContainerDataEntityObject: GetContainerDataEntityObject){
        return await this.Service.post(SIMPOLO_END_POINT,"Administration/GetContainerData",GetContainerDataEntityObject)
    }
    async CreateContainerService(CreateContainerEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Administration/CreateNewCartons", CreateContainerEntityObject)
    }
    async JSPrintService(PrintEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Administration/GetContainerPrint", PrintEntityObject)
    }
    async NewtworkPrintService(PrintEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Administration/GetContainerPrint_Network", PrintEntityObject)
    }
}
