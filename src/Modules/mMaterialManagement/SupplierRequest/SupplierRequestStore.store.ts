import { action, makeObservable, observable } from "mobx";
import { SupplierRequestService } from './SupplierRequestService.service';
import { ISupplierRequest } from "./SupplierRequestUtils";

export class SupplierRequestStore extends SupplierRequestService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public SR_Contract_Data: ISupplierRequest[] = [];
    public TenantId :number | undefined;

    @action('get all Supplier Request data')
    async getSupplierRequestStore(SR_EntityObject: any) {
      //  
        const res: any = await this.getSupplierRequestService(SR_EntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
              
            if(getData.length) {
                for(var i = 0; i < getData.length; i++) {
                    if(getData.IsActive === 1){
                        getData.IsActive = 'Yes';
                    }
                }
                return getData;
            }
            else {
                return 0;
            }
            
        }
    }

    @action('save Supplier Request data')
    async getSaveUpdateSupplierDetailsStore(SaveUpdateSupplierDetailsEntityObject: any) {
       //  
        const res: any = await this.getSaveUpdateSupplierDetailsService(SaveUpdateSupplierDetailsEntityObject);
        return res;
    }
}

export const SupplierRequestStoreCreation = new SupplierRequestStore();