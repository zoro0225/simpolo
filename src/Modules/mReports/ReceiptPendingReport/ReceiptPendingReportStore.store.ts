import { makeObservable, action, observable } from "mobx";
import { ReceiptPendingReportService } from './ReceiptPendingReportService.service'

export class ReceiptPendingReportStore extends ReceiptPendingReportService {
    constructor() {
        super()
        makeObservable(this)
    }
    @observable
    public ReceiptPending: any = []
    @action('Get Receipt Pending report in page load')
    async Get_ReceiptPendingReportStore(Get_ReceiptPendingReportEntityObject: any) {
        const res: any = await this.Get_ReceiptPendingReportService(Get_ReceiptPendingReportEntityObject)
        
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
                this.ReceiptPending = getData;
                return getData.length ? getData[0].TotalRecords : 0;
        }
    }
    @action('Export Receipt Pending report in Excel')
    async ReceiptPendingReportExportStore(Get_ReceiptPendingReportEntityObject: any) {
        const res: any = await this.Get_ReceiptPendingReportService(Get_ReceiptPendingReportEntityObject)
        var getData = JSON.parse(res.data.result);
        var tempdata = []
        if (res.status === 200) {
            if (getData.length) {
                if (getData.length) {
                    for (let i = 0; i < getData.length; i++) {
                        tempdata.push(
                            {
                                "Store Ref. No.": getData[i].StoreRefNo,
                                "PO Number": getData[i].PONumber,
                                "Invoice Number": getData[i].InvoiceNumber,
                                "SKU": getData[i].MCode,
                                "Line Number": getData[i].LineNumber,
                                "Expected Qty.": getData[i].InvoiceQuantity,
                                "Received Qty.": getData[i].ReceivedQty,
                                "Pending Qty.": getData[i].PendingQty,
                            }
                        )
                    }

                }

            }
            return tempdata ? tempdata : []
        }
        else {
            return getData.length;
        }
    }
    @action('ClearStore')
    async ClearStore() {
        this.ReceiptPending = []
    }
}
export const ReceiptPendingReportNewStore = new ReceiptPendingReportStore();