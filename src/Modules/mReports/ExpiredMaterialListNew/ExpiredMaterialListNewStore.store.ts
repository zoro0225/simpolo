import { makeObservable, action, observable } from "mobx";
import { ExpiredMaterialService } from "./ExpiredMaterialListNewService.service";
import { GetExpMaterialListEntityObject } from './ExpiredMaterialListNewUtils'

export class ExpiredMaterialStore extends ExpiredMaterialService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public ExpiredMaterialList: any = [];
    @action('Get IB Customer Return in page load')
    async GetExpMaterialListStore(GetExpMaterialListEntityObject: any) {
        const res: any = await this.GetExpiredMaterialReportService(GetExpMaterialListEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            if(getData !== undefined && getData.length){
                this.ExpiredMaterialList = getData;
                return this.ExpiredMaterialList;
            }
            else {
                this.ClearStore()
                return []
            }
        }
    }
    @action('Export Material list in Excel')
    async ExpMaterialListExportStore(GetExpMaterialListEntityObject: GetExpMaterialListEntityObject) {
        const res: any = await this.GetExpiredMaterialReportService(GetExpMaterialListEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "Part No": getData[i].MCode,
                    "Tenant": getData[i].TenantName,
                    "Material Type": getData[i].MType,
                    "Location": getData[i].Location,
                    "Picked Qty.": getData[i].AvailableQty,
                    "UoM/Qty.": getData[i].UoM,
                    "Discrepancy": getData[i].HasDiscrepancy,
                    "End Time": getData[i].ExpiredOn,
                })
            }
        }
        return tempData;
    }
    @action('Clear Store')
    async ClearStore() {
        this.ExpiredMaterialList = []
    }
}
export const GetExpMaterialListNewStore = new ExpiredMaterialStore();