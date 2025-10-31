import { action, makeObservable, observable } from "mobx";
import { OperatorSummaryServiceReport  } from '../../mReports/OperatorSummaryReport/OperatorSummaryReportService.service'
export class OperatorSummaryReportStore extends OperatorSummaryServiceReport {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public OperatorSummaryReturns: any[] = [];

    @action('Get outboundary Table Data ')
    async OperatorSummaryDataStore(GetOperatorSummaryReportEntityObj: any) {         
        const res: any = await this.OperatorSummaryService(GetOperatorSummaryReportEntityObj);         
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.OperatorSummaryReturns = getData.Table;
            return getData.Table.length ? getData.Table.length : 0;
        }
    }

    @action('Export outboundary Data in Excel')
    async OperatorSummaryDataExportStore(GetOperatorSummaryReportEntityObj: any) {
        const res: any = await this.OperatorSummaryService(GetOperatorSummaryReportEntityObj);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "Operator Name": getData[i].OperatorName,
                    "OBD No.": getData[i].OBDNumber,
                    "SO Number": getData[i].SONumber,
                    "Assigned Qty.": getData[i].AssignedQty,
                    "Picked Qty.": getData[i].PickedQty,
                    "Inv. Qty.": getData[i].InvoiceQty,
                    "Start Time": getData[i].STARTTIME,
                    "End Time": getData[i].ENDTIME,
                })
            }
        }
        return tempData;
    }
    @action('ClearStore')
    async ClearStore() {
        this.OperatorSummaryReturns = []
    }
}

export const OperatorSummaryStoreCreation = new OperatorSummaryReportStore();