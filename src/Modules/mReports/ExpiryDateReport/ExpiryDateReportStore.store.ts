import { makeObservable, action, observable } from "mobx";
import { ExpiryDateReportService } from "./ExpiryDateReportService.service";

export class ExpiredMaterialStore extends ExpiryDateReportService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public expReturns: any[] = [];

    @action('Get Exp Material Table Data ')
    async ExpMaterialListStore(GetExpMaterialReportEntityObj: any) {
        const res: any = await this.GetExpMaterialListService(GetExpMaterialReportEntityObj);
        var getData = JSON.parse(res.data.result);
        let length = getData.Table.length
        if (res.status === 200) {
            for (let i = 0; i < length; i++) {
                getData.Table[i].SNo = (i + 1).toString()
            }
            this.expReturns = getData.Table;
            return getData.Table.length ? getData.Table.length : 0;
        }
    }

    @action('Clear Expiry Date Log ')
    async ClearExpiryDateLog(ClearExpiryDateLogEntityObject: any) {
        const res: any = await this.ClearExpiryDateLogService(ClearExpiryDateLogEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return getData
        }
    }
 
}
export const GetExpMaterialListNewStore = new ExpiredMaterialStore();