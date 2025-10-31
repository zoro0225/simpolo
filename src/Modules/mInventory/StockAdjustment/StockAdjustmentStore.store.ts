import { action, makeObservable, observable } from "mobx";
import { StockAdjustmentService } from "./StockAdjustmentService.service"


export class StockAdjustmentStore extends StockAdjustmentService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public GetStockAdjustmentList: any = [];
    @observable
    public TotalCount : number = 0

    @action('get Stock Adjustment List data')
    async GetStockAdjustmentStore(GetStockAdjustmentEntityObject: any) {
        const res: any = await this.GetStockAdjustmentService(GetStockAdjustmentEntityObject);
        var GetStockAdjustmentListData = JSON.parse(res.data.result).Table;
        var TotalCount = GetStockAdjustmentListData.length ? GetStockAdjustmentListData[0].TotalRecords : 0;
        this.TotalCount = TotalCount;
        this.GetStockAdjustmentList = GetStockAdjustmentListData;
        return GetStockAdjustmentListData;
    }   
}

export const GetStockAdjustmentStoreCreation = new StockAdjustmentStore();