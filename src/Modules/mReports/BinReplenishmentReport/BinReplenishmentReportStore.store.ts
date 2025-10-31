import { makeObservable, action, observable } from "mobx";
import { BinReplenishmentReportService } from './BinReplenishmentReportService.service'
import { GetBinReplenishmentReportEntityObject } from './BinReplenishmentReportUtils'

export class BinReplenishmentReportStore extends BinReplenishmentReportService {
    constructor() {
        super();
        makeObservable(this)
    }
    @observable
    public BinReplenishmentReport: any = [];

    @action('Get IB Customer Return in page load')
    async GetMaterialTracking_InStore(GetBinReplenishmentReportEntityObject: GetBinReplenishmentReportEntityObject) {
        
        const res: any = await this.GetBinReplenishmentReportService(GetBinReplenishmentReportEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.BinReplenishmentReport = getData;
            return this.BinReplenishmentReport
        }
    }
    
    @action('Export IB Customer Return in Excel')
    async MaterialTrackingExport(GetBinReplenishmentReportEntityObject: GetBinReplenishmentReportEntityObject) {
        const res: any = await this.GetBinReplenishmentReportService(GetBinReplenishmentReportEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "SKU": getData[i].MCode,
                    "Suggested Location": getData[i].SuggestedRepBin,
                    "Min. Qty.": getData[i].MinimumStockLevel,
                    "Max. Qty.": getData[i].MaximumStockLevel,
                    "Available Qty.": getData[i].AvailableQty
                })
            }
        }
        return tempData;
    }
    @action('Clear Store')
    async ClearStore() {
        this.BinReplenishmentReport = []
    }
}
export const BinReplenishmentReportNewStore = new BinReplenishmentReportStore();