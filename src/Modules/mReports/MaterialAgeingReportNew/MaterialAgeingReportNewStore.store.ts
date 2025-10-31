import { makeObservable, action, observable } from "mobx";
import { MaterialAgeingReportService } from "./MaterialAgeingReportNewService.service";

export class MaterialAgeingReportStore extends MaterialAgeingReportService {
    constructor() {
        super()
        makeObservable(this)
    }
    @observable
    public MaterialAgeingNew: any = []
    @action('Get Material Ageing report in page load')
    async getMaterialAgeingReportStore(getMaterialAgeingReportEntityObject: any) {
        const res: any = await this.getMaterialAgeingNewService(getMaterialAgeingReportEntityObject)
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.MaterialAgeingNew = getData;
            return getData.length ? getData[0].TotalRecords : 0;
        }
    }
    @action('Export Material Ageing report in Excel')
    async MaterialAgeingReportExport(getMaterialAgeingReportEntityObject: any) {
        const res: any = await this.getMaterialAgeingNewService(getMaterialAgeingReportEntityObject)
        var getData = JSON.parse(res.data.result);
       var tempData = [];
        if (getData.length) {
            
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "S. No.": i+1,
                    "SKU": getData[i].PartNo,
                    "SKU Description": getData[i].MDescription,
                    "Tenant":getData[i].TenantName,
                    "Location": getData[i].Location,
                    "UoM/Qty.": getData[i].UoM,
                    "Available Qty.": getData[i].AvailableQTY,
                    "Received Date": getData[i].ReceivedDate,
                    "Age in Days": getData[i].Age,
                    // "Unit Price":getData[i].UnitPrice,
                })
            }
        }
        return tempData;
    }
    @action('Clear Store')
    async ClearStore() {
        this.MaterialAgeingNew = []
    }
}
export const MaterialAgeingReportNewStore = new MaterialAgeingReportStore();