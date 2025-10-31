import { SIMPOLO_END_POINT } from './../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class ProjectStockTransferService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }

    async GetProjectStockService(GetPrjctTransferEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inventory/GetProjectStockList', GetPrjctTransferEntityObject)
    }

    async TransferProjectStockService(TransferProjectStockEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Inventory/UpdateProjectstockTransferQty', TransferProjectStockEntityObject)
    }
}

