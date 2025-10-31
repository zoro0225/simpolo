import { action, makeObservable, observable } from "mobx";
import { GoodsInService } from "./GoodsInService.service";

export class GoodsInStore extends GoodsInService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public SuggestedListTableData: any = [];
    @observable
    public GetGoodsInListData:any=[];

    @action('get Suggested List Table Data')
    async GetSuggestedListStore(ReceivingTallyReportEntityObject: any) {
        this.SuggestedListTableData = [];
        const res: any = await this.GetSuggestedListService(ReceivingTallyReportEntityObject);
        var Getdata = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            this.SuggestedListTableData = Getdata;
            return Getdata
        }
    }
    @action('get Putaway List / Goods In Table Data')
    async GetGoodsInListStore(GoodsInListEntityObject: any) {
        this.GetGoodsInListData = [];
        const res: any = await this.GetGoodsInListService(GoodsInListEntityObject);
        var Getdata = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            this.GetGoodsInListData = Getdata;
        }
    }
}
export const GoodsInStoreCreation = new GoodsInStore();