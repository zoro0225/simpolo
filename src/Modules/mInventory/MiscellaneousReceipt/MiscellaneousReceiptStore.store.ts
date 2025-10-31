import { action, makeObservable, observable } from "mobx";
import { MiscellaneousReceiptService } from './MiscellaneousReceiptService.service';
import { IMiscellaneousReceipt } from "./MiscellaneousReceiptUtils";

export class MiscellaneousReceiptStore extends MiscellaneousReceiptService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public MiscellaneousReceipt: IMiscellaneousReceipt[] = [];
    @observable
    public MiscellaneousReceiptData: IMiscellaneousReceipt[] = [];
 
    @action('get LoadMaterialDetails')
    async getLoadMaterialDetails(LoadMaterialDetailsEntityObject: any) {
        const res: any = await this.getLoadMaterialDetailsService(LoadMaterialDetailsEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.MiscellaneousReceiptData=getData;
            return getData;
            
        }
    }
    @action('get MiscellaneousReceipt')
    async getMiscellaneousReceiptStore(MiscellaneousReceiptEntityObject: any) {
        const res: any = await this.getMiscellaneousReceiptDataService(MiscellaneousReceiptEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {             
           this.MiscellaneousReceipt=getData
           return getData;
            
        }
    }
    @action('Clear Store')
    async ClearStore() {
        this.MiscellaneousReceipt = [];
        this.MiscellaneousReceiptData = [];
        
    }
}

export const MiscellaneousReceiptStoreCreation = new MiscellaneousReceiptStore();