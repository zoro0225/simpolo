import { action, makeObservable, observable } from "mobx";
import { RTReportService } from "./RTReportService.service";

export class RTReportStore extends RTReportService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public RTReportTableData: any = [];
    @observable
    public RTReprtStatus: any = [];
    @action('get RTReport Table Data')
    async getReceivingTallyReportStore(ReceivingTallyReportEntityObject: any) {
        const res: any = await this.getReceivingTallyReportService(ReceivingTallyReportEntityObject);
        var Getdata = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.RTReportTableData = Getdata?.Table;
            this.RTReprtStatus = res.data?.responseCode === undefined || res.data?.responseCode === null || res.data?.responseCode === "" ? 0 : JSON.parse(res.data?.responseCode);
            return Getdata?.Table.length ? Getdata?.Table : []
        }
    }
    @action('get Receive Tally Data')
    async getReceiveTallySheetDataStore(ReceiveTallyEntityObject: any) {
        const res: any = await this.getReceiveTallySheetDataService(ReceiveTallyEntityObject);
        var Getdata = JSON.parse(res.data.result);
        if (res.status === 200) {
            if(Getdata.length) {
                return Getdata;
            }
            else return []
        }
    }
}
export const RTReportStoreCreation = new RTReportStore();