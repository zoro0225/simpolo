import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class OBDLoadPointMappingService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetOBDDetailsTokenWiseService(OBDLoadPointMappingEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/GetOBDDetailsTokenWise', OBDLoadPointMappingEntityObject)
    }
    async getTokenNumberService(TokenNumberServiceEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'GroupOBD/UpdateOBDTokenPointData', TokenNumberServiceEntityObject)
    }
    async GetDetailsByTokenWiseService(TokenNumberServiceEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'GroupOBD/GetDetailsByTokenWise', TokenNumberServiceEntityObject)
    }
    async DeleteOBDTokenWiseService(TokenNumberServiceEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'GroupOBD/DeleteOBDTokenPointData', TokenNumberServiceEntityObject)
    }
    async AddOBDTokenWiseService(SaveVLPDOBDEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/AddTokenOBD', SaveVLPDOBDEntityObject)
    }
}