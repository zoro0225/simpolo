import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
export class EmployeeRequestFormService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async UpdateEmployeeHeaderDataService (UpdateEmployeeHeaderDataEntityObject:any) {
        // 
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/UpdateEmployeeHeaderData',UpdateEmployeeHeaderDataEntityObject)
    }
    async GetEmployeeRequestForm (GetEmployeeRequestFormEntityObject:any) {
        // 
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/GetEmployeeRequestForm',GetEmployeeRequestFormEntityObject)
    }
    async MaterialQtyUpdate (MaterialQtyUpdateEntityObject:any) {
        // 
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/MaterialQtyUpdate',MaterialQtyUpdateEntityObject)
    }
    async EmployeeRequestConfirmation (EmployeeRequestConfirmationEntityObject:any) {
        // 
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/EmployeeRequestConfirmation',EmployeeRequestConfirmationEntityObject)
    }
    async UpsertQualityVerification (UpsertQualityVerificationEntityObject:any) {
        // 
        return await this.Service.post(SIMPOLO_END_POINT,'Orders/UpsertQualityVerification',UpsertQualityVerificationEntityObject)
    }
    async InitiatePickService(InitiatePickEntityObject: any) {
        // 
        return await this.Service.post(SIMPOLO_END_POINT, 'Orders/LabSampleRequest_InitiatePick', InitiatePickEntityObject)
    }
    async MaterialQtyPickUpdate(MaterialQtyInitiateEntityObject: any) {
        // 
        return await this.Service.post(SIMPOLO_END_POINT, 'Orders/MaterialPickQtyUpdate', MaterialQtyInitiateEntityObject)
    }
}
