import { action, makeObservable, observable } from "mobx";
import { SupplierListService } from './SupplierListService.service';
import { 
    ISupplierList,
    SupplierListEntityObject 
} from "./SupplierListUtils";

export class SupplierListStore extends SupplierListService {
    // [x: string]: any;
    @observable
    public SupplierListData: ISupplierList[] = [];
    constructor() {
        super();
        makeObservable(this);
    }

    //  @observable
    //  public userIdInfo: any;

    @action('get all Suppler data')
    async SupplierListStore(SupplierListEntityObject: SupplierListEntityObject) {
         
        const res: any = await this.getSupplierListService(SupplierListEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
        this.SupplierListData = getData
        }
    }
    @action('Export data')
    async SupplierListExportStore(SupplierListEntityObject: SupplierListEntityObject) {
         
        const res: any = await this.getSupplierListService(SupplierListEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData=[];
        if (getData.length) {
            for(var i = 0; i < getData.length; i++) {
                tempData.push({
                    "Account":getData[i].AccountCode,
                    "Supplier": getData[i].SupplierName ,
                    "Supplier Code": getData[i].SupplierCode 
                   })
            }
        }
        return tempData;
    }
}

export const SupplierListStoreCreation = new SupplierListStore();