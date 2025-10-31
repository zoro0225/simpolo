import { makeObservable, action, observable } from "mobx";
import { GRNPendingService } from './GRNPendingService.service'
import { getGRNPendingListEntityObject } from './GRNPendingUtils';

export class GRNPendingStore extends GRNPendingService {
    constructor() {
        super();
        makeObservable(this)
    }
    @observable
    public GRNPending: any = [];
    @action('Get Inventory Dispersion in page load')
    async getGRNPendingListStore(getGRNPendingListEntityObject: getGRNPendingListEntityObject) {
        const res: any = await this.getGRNPendingListService(getGRNPendingListEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.GRNPending = getData;
            return this.GRNPending
        }
    }
    @action('excel Inventory Dispersion in export')
    async GRNPendingListExport(getGRNPendingListEntityObject: getGRNPendingListEntityObject) {
        const res: any = await this.getGRNPendingListService(getGRNPendingListEntityObject);
        var getData = JSON.parse(res.data?.result);
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "S.No.": i+1,
                    "Store Ref. No.": getData[i]?.StoreRefNo,
                    "Vehicle No": getData[i]?.VehicleNo,
                    // "TenantCode": getData[i]?.TenantCode,
                    "Unloading Date": getData[i]?.Unloadingdate,
                    "Inventory Location": getData[i]?.Location,
                    "Quantity": getData[i]?.Quantity,
                    "Putaway Status": getData[i]?.PutawayStatus,
                    // "PONumber": getData[i]?.PONumber,
                    // "InvoiceNumber": getData[i]?.InvoiceNumber,
                    // "SKU": getData[i]?.MCode,
                    // "LineNumber": getData[i]?.LineNumber,
                    "Received Date": getData[i]?.ReceivedDate?.split(' ')[0]
                })
            }
            return tempData ? tempData : []
        }
    }
    @action('ClearStore')
    async ClearStore() {
        this.GRNPending = []
    }
}
export const GRNPendingNewStore = new GRNPendingStore();