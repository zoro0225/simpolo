import { action, makeObservable, observable } from "mobx";
import { SkipLogServiceReport } from "./SkipLogService.service";
export class SkipLogReportStore extends SkipLogServiceReport {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public SkipLogReturns: any[] = [];

    @action('Get LogAudit Data in page load')
    async GetSkipLogDataStore(SkipLogServiceEntityObj: any) {
        const res: any = await this.SkipLogService(SkipLogServiceEntityObj);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            let length = getData.Table.length
            for (let i = 0; i < length; i++) {
                getData.Table[i].SNo=(i+1).toString()
            }
            // this.SkipLogReturns.push(SNo)
            this.SkipLogReturns = getData.Table;
            return this.SkipLogReturns;
        }
    }
    @action('Export LogAudit Data in Excel')
    async SkipLogDataExport(SkipLogServiceEntityObj: any) {
        const res: any = await this.SkipLogService(SkipLogServiceEntityObj);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({
                        "User": getData[i].FirstName + getData[i].LastName,
                        "Reference Number": getData[i].RefNo,
                        "SKU": getData[i].Mcode,
                        "Description": getData[i].MDescription,
                        "Location": getData[i].Location,
                        "Skip Qty.": getData[i].SkipQuantity,
                        "Skip Reason": getData[i].Reason,
                        "Created On": getData[i].CreatedOn
                    })
                }
            }
            return tempData ? tempData : [];
        }
    }

    @action('Clear SkipLog Data')
    async ClearSkipLogData(ClearSkipLogEntityObject: any) {
        const res: any = await this.ClearSkipLogService(ClearSkipLogEntityObject);
        var temp = res.data.result;
        if (res.status === 200) {
            return temp ? temp : []
        }
    }

    @action('ClearStore')
    async ClearStore() {
        this.SkipLogReturns = []
    }
    
}

export const SkipLogReturnsStoreCreation = new SkipLogReportStore();