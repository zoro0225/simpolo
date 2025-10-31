import { makeObservable, action, observable } from "mobx";
import { IBSummaryReportService } from './IBSummaryReportService.service';
import { GetIBSummaryReportEntityObject } from './IBSummaryReportUtils';

export class IBSummaryReportStore extends IBSummaryReportService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public IBSummaryReport: any[] = [];
    @observable
    public IBSummaryTotalData: any[] = [];
    
    @action('Get IB Summary Data in page load')
    async GetIBSummaryReportStore(GetIBSummaryReportEntityObject: GetIBSummaryReportEntityObject) {
        const res: any = await this.GetIBSummaryReportService(GetIBSummaryReportEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.IBSummaryReport = getData.Table1;
            this.IBSummaryTotalData = getData.Table4;
            return getData ? getData.Table3[0].Total :0
        }
    }
    @action('Export IB Summary Data in Excel')
    async IBSummaryReportExcelStore(GetIBSummaryReportEntityObject: GetIBSummaryReportEntityObject) {
        const res: any = await this.GetIBSummaryReportService(GetIBSummaryReportEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempdata=[]
        if (res.status === 200) {
            if (getData.Table.length) {
                for (let i = 0; i < getData.Table.length; i++) {
                    tempdata.push(
                        {
                            "S. No.": i + 1,
                            "Tenant Code": getData.Table[i].TenantCode,
                            "Supplier": getData.Table[i].SupplierName,
                            "Store Ref. No.": getData.Table[i].StoreRefNo,
                            "SAP Ref. No.": getData.Table[i].SAPRefNo,
                            "Shipment Type": getData.Table[i].ShipmentType,
                            "Gate Entry Date": getData.Table[i].CreatedOn,
                            "Pending Received Qty.":getData.Table[i].ReceivingPendingQty,
                            "Received Qty.":getData.Table[i].ReceivedQty,
                            "Pending GRN Qty.": getData.Table[i].PendingGRNQuantity,
                            "GRN Qty.": getData.Table[i].GRNQuantity,
                            "Pending Putaway Qty.": getData.Table[i].PendingPutawayQuantity,
                            "Putaway Qty.": getData.Table[i].PutawayQuantity
                        }
                    )
                }
            }
            return tempdata ? tempdata : []
        }
    }
    @action('Clear Store')
    async ClearStore() {
        this.IBSummaryReport = []
        this.IBSummaryTotalData = []
    }
}
export const IBSummaryStore = new IBSummaryReportStore();