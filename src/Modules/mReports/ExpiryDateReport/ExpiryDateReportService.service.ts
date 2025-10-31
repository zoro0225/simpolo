import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class ExpiryDateReportService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetExpMaterialListService(GetExpMaterialListEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/GetExpiryDateTransferData", GetExpMaterialListEntityObject)
    }
    async ClearExpiryDateLogService(ClearExpiryDateLogEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Reports/UpdateExpiryDateTrasferLog", ClearExpiryDateLogEntityObject)
    }

}