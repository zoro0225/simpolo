import { action, makeObservable, observable } from "mobx";
import { DeliveryCreationService } from './DeliveryCreationService.service';

export class DeliveryCreationStore extends DeliveryCreationService {
    constructor() {
        super();
        makeObservable(this);
    }


    @action('get SO data')
    async getSOStore(DeliveryCreationEntityObject: any) {
        const res: any = await this.getSOService(DeliveryCreationEntityObject);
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

export const DeliveryCreationStoreCreation = new DeliveryCreationStore();