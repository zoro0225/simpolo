import { action, makeObservable, observable } from "mobx";
import { ReleaseOBDItemsService } from './ReleaseOBDItemsService.service';


export class ReleaseOBDItemsStore extends ReleaseOBDItemsService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public ReleaseOBDItemsData:any = [];

    @action('get all Release OBD data')
    async getReleaseOBDItemsStore(ReleaseOBDItemsEntityObject: any) {
        
        const res: any = await this.getReleaseOBDItemsService(ReleaseOBDItemsEntityObject);
        
        if (res.status === 200) {
             var getData =JSON.parse(res.data.result).Table;
            if(getData) {
                this.ReleaseOBDItemsData =getData
                //this.ReleaseOBDItemsData=getData;
                return getData
            }
        }
    }
}

export const ReleaseOBDItemsStoreCreation = new ReleaseOBDItemsStore();