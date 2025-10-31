import { action, makeObservable } from "mobx";
import { OBDLoadPointMappingService } from './GroupOBDTokenWiseListService.service';

export class OBDLoadPointMappingStore extends OBDLoadPointMappingService {
    constructor() {
        super();
        makeObservable(this);
    }
    @action('get SO data')
    async GetOBDDetailsTokenWiseStore(OBDDetailsTokenWiseEntityObject: any) {
        const res: any = await this.GetOBDDetailsTokenWiseService(OBDDetailsTokenWiseEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            return getData
        }
    }
}

export const OBDLoadPointMappingStoreCreation = new OBDLoadPointMappingStore();