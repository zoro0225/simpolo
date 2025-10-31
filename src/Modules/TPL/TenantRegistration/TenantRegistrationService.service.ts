import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class TenantRegistrationService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getTenantRegistraionService (TenantListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/GetTenantList',TenantListEntityObject)
    }
    async getTenantRegistrationContractService (TR_Contract_EntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/GetTenantContractData',TR_Contract_EntityObject)
    }
    async SaveUpdateTenantRegistrationService (SaveUpdateTenantDetsilsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/SaveUpdateTenantData',SaveUpdateTenantDetsilsEntityObject)
    }
    async SaveUpdateTenantContractService (SaveUpdateTenantContractDataEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/SaveUpdateTenantContractData',SaveUpdateTenantContractDataEntityObject)
    }
    async DeleteUserDetailsService (DeleteUserDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/DeleteTenantContractData',DeleteUserDetailsEntityObject)
    }
    async SaveQRCodeService (SaveQRCodeEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'MasterData/GetBarcodeLabelData',SaveQRCodeEntityObject)
    }
}