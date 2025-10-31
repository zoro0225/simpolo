import { action, makeObservable, observable } from "mobx";
import { CycleCountDetailsService } from "./CycleCountDetailsService.service";

export class CycleCountDetailsStore extends CycleCountDetailsService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public CycleCountDetailsData: any = [];
    @observable
    public EntityConfigurationList: any = [];
    @observable
    public ShipmentVerificationListData: any = [];

    @action('get all Cycle Count Details')
    async GetCycleCountDetailsStore(CycleCountDetailsEntityObject: any) {
        const res: any = await this.GetCycleCountDetailsService(CycleCountDetailsEntityObject);
        var CycleCountDetailsData = JSON.parse(res.data.result).Table;
        return CycleCountDetailsData;
    }
    @action('get Entity Configuration List Details')
    async GetEntityConfigurationListStore(EntityConfigurationListEntityObject: any) {
        const res: any = await this.GetEntityConfigurationListService(EntityConfigurationListEntityObject);
        var EntityConfigurationListData = JSON.parse(res.data.result);
        if (res.status === 200){
            this.EntityConfigurationList = EntityConfigurationListData.Table3;
        }
    }
    @action('get Entity Configuration List Details')
    async GetShipmentVerificationListStore(EntityConfigurationListEntityObject: any) {
        const res: any = await this.GetCC_ShipmentVerificationDetailsService(EntityConfigurationListEntityObject);
        var ShipmentVerificationListData = JSON.parse(res.data.result).Table7;
        return ShipmentVerificationListData;
    }
    @action('Clear Store')
    async ClearStore() {
        this.EntityConfigurationList = [];
    }
}

export const CycleCountDetailsStoreCreation = new CycleCountDetailsStore();