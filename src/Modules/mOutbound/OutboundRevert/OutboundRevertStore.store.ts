import { action, makeObservable, observable } from "mobx";
import { OutboundRevertService } from './OutboundRevertService.service';


export class OutboundRevertStore extends OutboundRevertService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public OBDRevertListData:any = [];
    @observable
    public OBDRevertPopupData:any = [];
    
    @observable
    TotalCount:number= 0;

    @action('get Revert OBD data')
    async getOBDRevertListStore(OBDRevertListEntityObject: any) {
        const res: any = await this.getOBDRevertListService(OBDRevertListEntityObject);
        var getData =JSON.parse(res.data.result);         
        if (res.status === 200) {
            this.OBDRevertListData=getData.Table;
        }
        return getData.Table.length
    }
    @action('Get the Revert Data in page load')
    async GetPickingRevertDataStore(PickingRevertDataEntityObject: any){
        const res: any = await this.getPickingRevertDataService(PickingRevertDataEntityObject);
        var getData = JSON.parse(res.data.result)
         
        if(res.status ===200){
            this.OBDRevertPopupData= getData;
            return getData
        }
    }
}

export const OutboundRevertStoreCreation = new OutboundRevertStore();