import { action, makeObservable } from "mobx";
import { SupplierReturnService } from "./SupplierReturnService.service";

export class SupplierReturnStore extends SupplierReturnService {
    constructor() {
        super();
        makeObservable(this);
    }    
 
    @action('get all Supplier Return data')
    async getSupplierReturnStore(SupplierReturnEntityObject: any) {        
        const res: any = await this.getSupplierReturnService(SupplierReturnEntityObject);
        if(res.status === 200) {
            var tempData = JSON.parse(res.data.result).Table;
            return tempData;
        }
    }

    @action('get all Transfer Supplier Return data')
    async getTransferSupplierReturnStore(TransferSupplierReturnEntityObject: any) { 
        const res: any = await this.getTransferSupplierReturnService(TransferSupplierReturnEntityObject);
        return res;
    }
}
export const SupplierReturnStoreCreation = new SupplierReturnStore();