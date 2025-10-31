import { action, makeObservable, observable } from "mobx";
import { ReleaseOutboundService } from './ReleaseOutbundService.service';


export class ReleaseOutboundStore extends ReleaseOutboundService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public ReleaseOutboundData:any = [];

    @observable
    public TotalRecords:number = 0;

    @action('get all Release OBD data')
    async getReleaseOBDStore(ReleaseOBDEntityObject: any) {
       //  
        const res: any = await this.getReleaseOBDService(ReleaseOBDEntityObject);
        var getData =JSON.parse(res.data.result).Table;
        if (res.status === 200) {
             
            this.ReleaseOutboundData = getData;
            this.TotalRecords = getData.length ? getData[0].TotalRecords : 0 ;
            return getData;
        }
    }
}

export const ReleaseOutboundStoreCreation = new ReleaseOutboundStore();