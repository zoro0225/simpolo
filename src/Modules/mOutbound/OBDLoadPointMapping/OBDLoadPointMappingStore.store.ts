import { action, makeObservable } from "mobx";
import { OBDLoadPointMappingService } from './OBDLoadPointMappingService.service';

export class OBDLoadPointMappingStore extends OBDLoadPointMappingService {
    constructor() {
        super();
        makeObservable(this);
    }

    @action('get SO data')
    async getSOStore(OBDLoadPointMappingEntityObject: any) {
        const res: any = await this.getSOService(OBDLoadPointMappingEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            return getData
        }
    }
    @action('get SO data')
    async getLoadingPointsStore(OBDLoadPointMappingEntityObject: any) {
        const res: any = await this.getLoadingPointSataService(OBDLoadPointMappingEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            return getData
        }
    }
    @action('get OBD creation')
    async getOBDCreationStore(OBDCreationEntityObject: any) {
        const res: any = await this.getGroupOBDCreationService(OBDCreationEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            return getData
        }
    }
}

export const OBDLoadPointMappingStoreCreation = new OBDLoadPointMappingStore();