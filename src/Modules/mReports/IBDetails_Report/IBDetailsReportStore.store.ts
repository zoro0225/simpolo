import { makeObservable, action, observable } from "mobx";
import { IBDetailsReportService } from './IBDetailsReportService.service';
import { GetIBSummaryReportEntityObject } from './IBDetailsReportUtils';

export class IBSummaryReportStore extends IBDetailsReportService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public IBSummaryReport: any[] = [];
    @observable
    IBDetailsTotalData: any[] = [];
    
    @action('Get IB Summary Data in page load')
    async GetIBSummaryReportStore(GetIBSummaryReportEntityObject: GetIBSummaryReportEntityObject) {
        const res: any = await this.GetIBSummaryReportService(GetIBSummaryReportEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.IBSummaryReport = getData?.Table1;
            this.IBDetailsTotalData = getData?.Table4;
            return getData ? getData?.Table3[0]?.Total :0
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
                            "Tenant Code": getData.Table[i].TenantCode,
                            "Supplier Name": getData.Table[i].SupplierName,
                            "Store Ref. No.": getData.Table[i].StoreRefNo,
                            "SKU": getData.Table[i].MCode,
                            "Description": getData.Table[i].MDescription,
                            "Batch No.": getData.Table[i].BatchNo,
                            "Invoice Qty.": getData.Table[i].InvoiceQuantity,
                            "Invoice No.": getData.Table[i].InvoiceNumber,
                            "PO No.": getData.Table[i].PONumber,
                            "Gate Entry Date": getData.Table[i].CreatedOn,
                            "Pending Received Qty." : getData.Table[i].PendingRecievingQty,
                            "Received Qty." : getData.Table[i].ReceivedQuantity,
                            "Pending Putaway Qty.": getData.Table[i].PendingPutawayQuantity,
                            "Putaway Qty.": getData.Table[i].PutawayQuantity,
                            "Pending GRN Qty.": getData.Table[i].PendingGRNQuantity,
                            "GRN Qty.": getData.Table[i].GRNQuantity,
                            "SAP Ref. No.": getData.Table[i].GRNNumber,
                            "Shipment Type": getData.Table[i].ShipmentType,
                            "GRN Done By": getData.Table[i]["GRN DONE BY"],
                            "Excess Qty.": getData.Table[i].ExcessQuantity,
                            "Shortage Qty.": getData.Table[i].ShortageQuantity,
                            "Inbound Status": getData.Table[i].InboundStatus,
                            "Inbound Date": getData.Table[i].InboundDate.split('T')[0]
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
        this.IBDetailsTotalData = []
    }
}
export const IBSummaryStore = new IBSummaryReportStore();