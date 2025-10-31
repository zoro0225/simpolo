import { action, makeObservable, observable } from "mobx";
import { PickListService } from './PickListService.service';

export class PickListStore extends PickListService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable 
    public PickListViewReport : any[] = []

    @observable
    public PickListViewSummarizeReport : any[] = [];
    
    @action('get Pick List')
    async getPickListStore(PickListEntityObject: any) {
        const res: any = await this.getPickListService(PickListEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            return getData
        }
    }

    @action('release VLPD items')
    async getReleaseVLPDItemsStore(VLPDReleaseItemsEntityObject: any) {
        const res: any = await this.getReleaseVLPDItemsService(VLPDReleaseItemsEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return getData
        }
    }

    @action('get View Pick List')
    async getViewPickListStore(ViewPickListEntityObject: any) {
        const res: any = await this.getViewPickListService(ViewPickListEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            this.PickListViewReport = JSON.parse(res.data.result).Table1;
            return getData
        }
    }
    @action('get View Pick List')
    async getViewPickListSummarizeStore(ViewPickListSummerizeEntityObject: any) {
        const res: any = await this.getViewPickListSummerizeService(ViewPickListSummerizeEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            this.PickListViewSummarizeReport = JSON.parse(res.data.result).Table1;
            return getData
        }
    }

    @action('get View Pending SKU List')
    async getPendingSKUListStore(ViewPickListEntityObject: any) {
        const res: any = await this.getPendingSKUListService(ViewPickListEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            return getData
        }
    }
    @action('get View Reserved SKU List')
    async getReservedSKUListStore(ReservedSKUListEntityObject: any) {
        const res: any = await this.getReservedSKUListService(ReservedSKUListEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            return getData
        }
    }

    @action('get Update View Pick List')
    async getUpdatePickListStore(UpdatePickListEntityObject: any) {
        const res: any = await this.getUpdateViewPickListService(UpdatePickListEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return getData
        }
    }

    @action('verify Pick List')
    async getVerifyickListStore(VerifyPickListEntityObject: any) {
        const res: any = await this.getVerifyPickListService(VerifyPickListEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return getData
        }
    }

    @action('Clear Store')
    async ClearStore() {
        this.PickListViewReport = []
    }
}

export const PickListStoreCreation = new PickListStore();