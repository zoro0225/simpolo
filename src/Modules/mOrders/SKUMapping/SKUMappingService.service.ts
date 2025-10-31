import { SIMPOLO_END_POINT } from '../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';

export class SKUMappingService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getUnmappedSKUListService(MaterialMasterEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/GetUnmappedSKUList', MaterialMasterEntityObject)
    }
    async SaveUnMappedSKUService(SaveUnMappedSKUEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'HouseKeeping/SaveUnmappedZoneSKUData', SaveUnMappedSKUEntityObject)
    }
}