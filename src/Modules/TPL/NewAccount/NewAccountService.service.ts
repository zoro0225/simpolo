import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class NewAccountService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getAccountDetailsService (AccountDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Account/GetAccountDetails',AccountDetailsEntityObject)
    }
    // async getNewAccountServiceById (AccountListEntityObject:AccountListEntityObject) {
    //     return await this.Service.post("",'Account/GetAccountInfo',AccountListEntityObject)
    // }
    async getWarehouseDetailsService (WarehouseDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Account/GetWareHouseList',WarehouseDetailsEntityObject)
    }
    async getUserDetailsService (UserDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Account/GetUserList',UserDetailsEntityObject)
    }
    async SaveupdateAccountDetailsService (SaveupdateAccountDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Account/UpsertAccount',SaveupdateAccountDetailsEntityObject)
    }   
    async DeleteWarehouseService(DeleteWarehouseEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Account/DeleteWarehouse',DeleteWarehouseEntityObject)
    }
    async SaveupdateUserInfoService (SaveUpdateUserInfoEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'Account/UpsertUser',SaveUpdateUserInfoEntityObject)
    }   
}
