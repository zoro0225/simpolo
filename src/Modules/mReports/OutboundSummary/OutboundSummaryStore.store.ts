import { action, makeObservable, observable } from "mobx";
import { OutboundSummaryServiceReport  } from '../../mReports/OutboundSummary/OutboundSummaryService.service'
export class OutboundSummaryReportStore extends OutboundSummaryServiceReport {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public OutboundSummaryReturns: any[] = [];
    @observable
    public OutboundSummaryTotalData: any[] = [];

    @action('Get outboundary Table Data ')
    async GetWarehouseOperatorDataStore(OutboundSummaryServiceEntityObj: any) {
        const res: any = await this.OutboundSummaryService(OutboundSummaryServiceEntityObj);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.OutboundSummaryReturns = getData?.Table;
            this.OutboundSummaryTotalData = getData?.Table1;
            return getData?.Table.length ? getData?.Table[0]?.TotalRecords : 0;
        }
    }

    @action('Export outboundary Data in Excel')
    async WarehouseOperatorDataExportStore(OutboundSummaryServiceEntityObj: any) {
        const res: any = await this.OutboundSummaryService(OutboundSummaryServiceEntityObj);
        var getData = JSON.parse(res.data.result)?.Table;
        return getData ? getData : []
    }
    @action('ClearStore')
    async ClearStore() {
        this.OutboundSummaryReturns = [];
        this.OutboundSummaryTotalData = [];
    }
}

export const OutboundSummaryStoreCreation = new OutboundSummaryReportStore();