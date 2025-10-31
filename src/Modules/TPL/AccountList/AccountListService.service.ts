import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class AccountListService {
    
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getAccountListService (AccountListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Account/GetAccountList',AccountListEntityObject)
    }
}