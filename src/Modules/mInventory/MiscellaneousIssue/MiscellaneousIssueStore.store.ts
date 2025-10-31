import { action, makeObservable, observable } from "mobx";
import { MiscellaneousIssueService } from './MiscellaneousIssueService.service';
import { IMiscellaneousIssue } from "./MiscellaneousIssueUtils";

export class MiscellaneousIssueStore extends MiscellaneousIssueService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public MiscellaneousData: IMiscellaneousIssue[] = [];

    @action('get LoadMaterialDetails')
    async getLoadMaterialDetails(LoadMaterialDetailsEntityObject: any) {
        const res: any = await this.getLoadMaterialDetailsService(LoadMaterialDetailsEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.MiscellaneousData = getData.Table1
            return getData;
        }
    }

    @action('Clear Store')
    async ClearStore() {
        this.MiscellaneousData = [];
    }
}

export const MiscellaneousIssueStoreCreation = new MiscellaneousIssueStore();