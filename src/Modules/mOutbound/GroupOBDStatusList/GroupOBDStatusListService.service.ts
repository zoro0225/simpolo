import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";

export class OBDLoadPointMappingService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getSOService(OBDLoadPointMappingEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/GetGroupOutboundDetails', OBDLoadPointMappingEntityObject)
    }
    async CreateOutboundService(CreateOutboundEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'CreateOutBound/CreateOutbound', CreateOutboundEntityObject)
    }
    async getCustomerService(CustomerEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCustomers', CustomerEntityObject)
    }
    async getSOTypeService(SOTypeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'GroupOBD/GetSOType', SOTypeEntityObject)
    }
    async getDeliverySiteService(DeliverySiteEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'GroupOBD/GetDeliverySites', DeliverySiteEntityObject)
    }
    async getGroupOBDCreationService(GroupOBDCreationEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/GroupOBDCreation', GroupOBDCreationEntityObject)
    }
    async getVehicleNumberForOBDService(VehicleNumberEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetVehicleListForGroupOBD', VehicleNumberEntityObject)
    }
    async getLoadingPointSataService(OBDLoadPointMappingEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/GetOBDDetailsLoadTokenWise', OBDLoadPointMappingEntityObject)
    }
    async saveLoadingPointsService(SaveLoadingPointsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'GroupOBD/UpsertOBDLoadPointData', SaveLoadingPointsEntityObject)
    }
    async getVLPDStatusService(VLPDStatusServiceEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'GroupOBD/GetVLPDStatus', VLPDStatusServiceEntityObject)
    }
    async getTokenNumberService(TokenNumberServiceEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'GroupOBD/UpdateOBDTokenPointData', TokenNumberServiceEntityObject)
    }
}