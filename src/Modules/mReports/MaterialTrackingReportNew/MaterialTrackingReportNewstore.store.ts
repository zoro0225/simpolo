import { makeObservable, action, observable } from "mobx";
import { MaterialTrackingReportService } from "./MaterialTrackingReportNewService.service";

export class MaterialTrackingReportStore extends MaterialTrackingReportService {
    constructor() {
        super();
        makeObservable(this)
    }
    @observable
    public InboundReceiptList: any = [];
    @observable
    public OutboundDeliveryList: any = [];

    @action('Get IB Customer Return in page load')
    async GetMaterialTrackingStore(GetMaterialTrackingEntityObject: any) {
        const res: any = await this.GetMaterialTrackingService(GetMaterialTrackingEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.InboundReceiptList = getData.Table;
            this.OutboundDeliveryList = getData.Table1;
            return getData.Table1.length === 0 ? getData.Table.length : getData.Table1.length
        }
    }
    @action('Export Customer Return in Excel')
    async MaterialTrackingExport(GetMaterialTrackingEntityObject: any) {
        const res: any = await this.GetMaterialTrackingService(GetMaterialTrackingEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return getData
        }
       
    }
    @action('Clear Store')
    async ClearStore() {
        this.InboundReceiptList = []
        this.OutboundDeliveryList = [];
    }
}
export const MaterialTrackingReportNewStore = new MaterialTrackingReportStore();