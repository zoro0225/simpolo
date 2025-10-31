import { action, makeObservable, observable } from "mobx";
import { RevertInboundService } from "./RevertInboundService.service";

export class RevertInboundStore extends RevertInboundService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public RevertInboundData: any = [];
    @observable
    public GRNDetails: any = [];

    @action('get all Revert Inbound data')
    async getRevertInboundStore(RevertInboundEntityObject: any) {
        this.RevertInboundData = [];
        const res: any = await this.getRevertInboundService(RevertInboundEntityObject);
        var tempData = JSON.parse(res.data.result).Table;
        
        if (res.status === 200) {
            this.RevertInboundData = tempData;
        }
    }
    @action('get PopUp Data for GRN Details')
    async getGRNDetailsStore(GRNDetailsEntityObject: any) {
        this.GRNDetails = [];
        const res: any = await this.GetGRNUpdateDetailsService(GRNDetailsEntityObject);
        var tempData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            this.GRNDetails = tempData;
        }
    }
}
export const RevertInboundStoreCreation = new RevertInboundStore();