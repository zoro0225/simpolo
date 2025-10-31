import { makeObservable, action, observable } from "mobx";
import { SOCancelinfoService } from './SOCancelinfoService.service'

export class SOCancelinfoStore extends SOCancelinfoService {
    
    constructor() {
        super()
        makeObservable(this)
    }
    @observable
    public ReceiptPending: any = []
    @action('Get SoCancel report ')
    async Get_SOcancelnfoStore(Get_ReceiptPendingReportEntityObject: any) {
        const res: any = await this.Get_SOcancelReport(Get_ReceiptPendingReportEntityObject)
        
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            if(getData.length){
                this.ReceiptPending = getData;
                return getData.length ? getData.TotalRecords : 0;
            }
          
        }
    }
    @action('Export Get SoCancel report')
    async ReceiptPendingReportExportStore(Get_ReceiptPendingReportEntityObject: any) {
        const res: any = await this.Get_SOcancelReport(Get_ReceiptPendingReportEntityObject)
        
        var getData = JSON.parse(res.data.result);
        var tempdata=[]
        if (res.status === 200) {
            if(getData.length){
                if(getData.length){
                    for(let i=0;i<getData.length;i++){
                        tempdata.push(
                            {
                               "S. No.":i+1,
                               "Receipt Ref. No.":getData[i].StoreRefNo,
                               "PO Number":getData[i].PONumber,
                               "Invoice Number":getData[i].InvoiceNumber,
                               "SKU":getData[i].MCode,
                               "Line Number":getData[i].LineNumber,
                               "Expected Qty.":getData[i].InvoiceQuantity,
                               "Received Qty.":getData[i].ReceivedQty,
                               "Pending Qty.":getData[i].PendingQty,
                            }
                        )
                    }
                    
                }
                return tempdata ? tempdata : []  
            }
           
        }
    }
    @action('ClearStore')
    async ClearStore() {
        this.ReceiptPending = []
    }
}
export const SOCancelStore = new SOCancelinfoStore();