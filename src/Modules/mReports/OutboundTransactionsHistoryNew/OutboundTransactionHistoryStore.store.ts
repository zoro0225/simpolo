import { action, makeObservable, observable } from "mobx";
import { OutboundTransactionHistoryServiceReport } from "./OutboundTransactionHistoryService.service";
export class OutboundTransactionHistoryReportStore extends OutboundTransactionHistoryServiceReport {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public OutboundTransactionReturns: any[] = [];

    @action('Get LogAudit Data in page load')
    async GetOutboundTransactionDataStore(OutboundTransactionHistoryServiceEntityObj: any) {
        const res: any = await this.OutboundTransactionHistoryService(OutboundTransactionHistoryServiceEntityObj);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {

            this.OutboundTransactionReturns = getData;
            return getData?getData:[];
        }
    }
    @action('Export outbound Transacation Data in Excel')
    async OutboundTransactionDataexportStore(OutboundSummaryServiceEntityObj: any) {
         const res: any = await this.OutboundTransactionHistoryService(OutboundSummaryServiceEntityObj);
        var getData = JSON.parse(res.data.result);
        var tempdata=[]
        if (res.status === 200) {
            for(let i=0;i<getData.length;i++){
                tempdata.push(
                    {
                       "Tenant Code":getData[i].TenantCode,
                       "SKU":getData[i].MCode,
                       "Year of Trans.":getData[i].TrYear,

                       "Jan":getData[i][1],
                       "Feb":getData[i][2],
                       "Mar":getData[i][3],
                       "Apr":getData[i][4],
                       "May":getData[i][5],
                       "Jun":getData[i][6],
                       "Jul":getData[i][7],
                       "Aug":getData[i][8],
                       "Sep":getData[i][9],
                       "Oct":getData[i][10],
                       "Nov":getData[i][11],
                       "Dec":getData[i][12],
                    }
                )
            }
            return tempdata 
        }
       
    }
    @action('ClearStore')
    async ClearStore() {
        this.OutboundTransactionReturns = []
    }
}

export const OutboundTransactioneStoreCreation = new OutboundTransactionHistoryReportStore();