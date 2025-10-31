import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class StockPostingService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getDataService (GetStockPostingObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/GetStockPosting',GetStockPostingObject)
    }
    async saveDataService (SaveStockPostingObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/StockPosting',SaveStockPostingObject)
    }
}