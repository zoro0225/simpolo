import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class POListService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getPOListService (POListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'POSO/GetPOList',POListEntityObject)
    }
}