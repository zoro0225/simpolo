import { action, makeObservable, observable } from "mobx";
import { MaterialMasterService } from './MaterialMasterService.service';
import { IMaterialMaster } from "./MaterialMasterUtils";

export class MaterialMasterStore extends MaterialMasterService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public MaterialMasterList: IMaterialMaster[] = [];
    @observable
    public TotalCount : number = 0

    @action('get all Material data')
    async getMaterialMasterStore(MaterialMasterEntityObject: any) {
         
        const res: any = await this.getMaterialMasterService(MaterialMasterEntityObject);
        var MaterialMasterData = JSON.parse(res.data.result);
         
        if (res.status === 200) {
            if(MaterialMasterData) {
                //return  MaterialMasterData;
                var TotalCount = MaterialMasterData.Table[0].NoofColumns;
                this.TotalCount = TotalCount ? TotalCount : 0;
                this.MaterialMasterList = MaterialMasterData.Table1;
                return MaterialMasterData.Table1.length
            }
            else {
                this.TotalCount = 0;
                this.MaterialMasterList = []
                return 0;
            }
            
        }
    }
    @action('get Export data')
    async getMaterialMasterStoreExport(MaterialMasterEntityObject: any) {
        const res: any = await this.getMaterialMasterService(MaterialMasterEntityObject);
        var getData = JSON.parse(res.data.result);
        getData = getData.Table1
        var tempData=[];
        if (getData.length) {
            for(var i = 0; i < getData.length; i++) {
                tempData.push({
                    "SKU":getData[i].MCode,
                    "Description": getData[i].MDescription,
                    "Material Type": getData[i].Type ,
                    "Material Group": getData[i].MaterialGroup ,
                    "Tenant Code":getData[i].TenantCode,
                    "Supplier Code":getData[i].SupplierCode
                   })
            }
        }
        return tempData;
    }
    @action('clear data')
    async clearData() {
        this.MaterialMasterList = [];
        this.TotalCount = 0;
    }
}

export const MaterialMasterStoreCreation = new MaterialMasterStore();