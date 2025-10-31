import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class CycleCountDetailsService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async GetCycleCountDetailsService (CycleCountDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/GetCycleCountlist',CycleCountDetailsEntityObject)
    } 
    async UpsertCycleCountHeaderDetailsService (SaveCycleCountDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/UpsertCycleCountHeader',SaveCycleCountDetailsEntityObject)
    } 
    async SaveUpdateCycleCountDetailsService(SaveCycleCountDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/SaveCC_ShipmentVerificationDetails', SaveCycleCountDetailsEntityObject)
    } 
    async GetEntityConfigurationListService (EntityConfigurationListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/GetCycleCountEntityConfiguration',EntityConfigurationListEntityObject)
    }
    async GetCC_ShipmentVerificationDetailsService (GetCC_ShipmentVerificationDetailsEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/GetCC_ShipmentVerificationDetails',GetCC_ShipmentVerificationDetailsEntityObject)
    }
    async SaveUpdateEntityConfigurationListService (SaveEntityConfigurationListEntityObject:any) {
         
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/CreateCC_EntityConfiguration',SaveEntityConfigurationListEntityObject)
    }
    async DeleteEntityConfigurationListService (DeleteEntityConfigurationListEntityObject:any) {
        return await this.Service.post(SIMPOLO_END_POINT,'HouseKeeping/DeleteCyclecountDetails',DeleteEntityConfigurationListEntityObject)
    }
    
}