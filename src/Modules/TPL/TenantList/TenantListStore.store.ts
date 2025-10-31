import { action, makeObservable, observable } from "mobx";
import { TenantListService } from './TenantListService.service';

export class TenantListStore extends TenantListService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public TenantList: any;

    @action('get all tenant data')
    async getTenantListStore(TenantListEntityObject: any) {
        this.TenantList = [];
        const res: any = await this.getTenantListService(TenantListEntityObject);
        var TenantData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.TenantList = TenantData.Table;
        }
    }
}

export const TenantListStoreCreation = new TenantListStore();
