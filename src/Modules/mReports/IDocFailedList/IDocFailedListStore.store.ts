import { action, makeObservable, observable } from "mobx";
import { IDocFailedListService } from "./IDocFailedListService.service";

export class IDocFailedListStore extends IDocFailedListService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public SkipLogReturns: any[] = [];

    @action('Get LogAudit Data in page load')
    async GetSkipLogDataStore(IdocFialedListServiceEntityObj: any) {
        const res: any = await this.IdocFialedListService(IdocFialedListServiceEntityObj);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.SkipLogReturns = getData.Table;
            return getData.Table ? this.SkipLogReturns : [];
        }
    }
    @action('Export LogAudit Data in Excel')
    async SkipLogDataExport(IdocFialedListServiceEntityObj: any) {
        const res: any = await this.IdocFialedListService(IdocFialedListServiceEntityObj);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return getData ? getData.Table : []
        }
    }
    @action('Active Failed IDoc')
    async ActiveFailedIDoc(ActiveFailedIDocEntityObj: any) {
        const res: any = await this.ActiveFailedIDocService(ActiveFailedIDocEntityObj);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return getData
        }
    }
    @action('ClearStore')
    async ClearStore() {
        this.SkipLogReturns = []
    }
    
}

export const IDocFailedListStoreCreation = new IDocFailedListStore();