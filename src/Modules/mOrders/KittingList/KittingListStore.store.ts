import { action, makeObservable, observable } from "mobx";
import { KitPlannerListService } from './KittingListService.service';
import { IKitPlannerList,KitPlannerListEntityObject } from "./KittingListUtils";

export class KitPlannerListStore extends KitPlannerListService {
    // [x: string]: any;
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public KitPlannerList: IKitPlannerList[] = [];
    public KitChildData: any[] = [];
 
    @action('get all tenant data')
    async getKitPlannerListStore(KitPlannerListEntityObject: KitPlannerListEntityObject) {
        this.KitPlannerList = [];
        const res: any = await this.getKitPlannerListService(KitPlannerListEntityObject);
        var KitPlannerListData = JSON.parse(res.data.result);
        if (res.status === 200) {
            if(KitPlannerListData.length) {
                this.KitPlannerList = KitPlannerListData;
                return 1
            }
            else {
                this.KitPlannerList = [];
                return 0
            }
            
        }
    }
    @action('get all tenant data')
    async getKitChildDataStore(KitChildDataEntityObject: any) {
        this.KitChildData = []
        const res: any = await this.getKitChildDataService(KitChildDataEntityObject);
        var KitPlannerListData = JSON.parse(res.data.result);
        if (res.status === 200) {
           this.KitChildData = KitPlannerListData.length === 0 ? [] : KitPlannerListData
        }
    }
}

export const KitPlannerListStoreCreation = new KitPlannerListStore();