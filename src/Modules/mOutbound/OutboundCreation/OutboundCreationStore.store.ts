import { action, makeObservable, observable } from "mobx";
import { OutboundCreationService } from './OutboundCreationService.service';

export class OutboundCreationStore extends OutboundCreationService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public SOData: any = [];

    @action('get SO data')
    async getSOStore(SOEntityObject: any) {
        this.SOData = [];
        const res: any = await this.getSOService(SOEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
             
            if(getData.length === 0) {
                this.SOData = 0;
            }
            else {
                this.SOData = getData;
            }
            return getData.length
        }
    }

    @action('Clear Store')
    async ClearStore() {
        this.SOData = [];
    }
}

export const OutboundCreationStoreCreation = new OutboundCreationStore();