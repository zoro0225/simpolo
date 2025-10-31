import { action, makeObservable, observable } from "mobx";
import { ManualOBDReleaseService } from './ManualOBDReleaseService.service';


export class ManualOBDReleaseStore extends ManualOBDReleaseService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public ReleaseOBDItemsData: any = [];

    @action('get all Release OBD data')
    async getReleaseOBDItemsStore(ReleaseOBDItemsEntityObject: any) {

        const res: any = await this.getReleaseOBDItemsService(ReleaseOBDItemsEntityObject);

        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            if (getData) {
                this.ReleaseOBDItemsData = getData
                //this.ReleaseOBDItemsData=getData;
                return getData
            }
        }
    }
}

export const ManualOBDReleaseStoreCreation = new ManualOBDReleaseStore();