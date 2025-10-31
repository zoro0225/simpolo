import { action, makeObservable, observable } from "mobx";
import { CurrentStockReportService } from './CurrentStockReportService.service';

export class CurrentStockReportStore extends CurrentStockReportService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public CurrentStockReport: any = [];
    @observable
    public CurrentStockReport1: any = [];
    @observable
    public TotalCount: any = [];


    @action('get Current Stock Details')
    async getCurrentStockReportStore(CurrentStockReportEntityObject: any) {
        this.CurrentStockReport = [];
        const res: any = await this.getCurrentStockReportService(CurrentStockReportEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            var tempData = getData.Table ? getData.Table : [];
            this.CurrentStockReport = tempData;
            this.TotalCount = getData.Table2 ? getData.Table2[0].NoOfRecords : 0;
            return [tempData, this.TotalCount]
        }
    }

    @action('get Current Stock Details')
    async getCurrentStockReportSKUStore(CurrentStockReportEntityObject: any) {
        this.CurrentStockReport1 = [];
        var TotalCount = 0;
        const res: any = await this.getCurrentStockReportServiceSKU(CurrentStockReportEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            var tempData = getData.Table ? getData.Table : [];
            this.CurrentStockReport1 = tempData;
            TotalCount = getData.Table2 ? getData.Table2[0].NoOfRecords : 0;
            return [tempData, TotalCount]
        }
    }

    @action('get Current Stock Details export')
    async getCurrentStockReportExportStore(CurrentStockReportEntityObject: any) {
        const res: any = await this.getCurrentStockReportService(CurrentStockReportEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = getData
        if (tempData) {
            return [getData.Table1, getData.Table2];
        }
    }


    @action('Clear Store')
    async ClearStore() {
        this.CurrentStockReport = [];
        this.CurrentStockReport1 = [];
    }
}

export const CurrentStockReportStoreCreation = new CurrentStockReportStore();