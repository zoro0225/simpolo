import { action, makeObservable, observable } from "mobx";
import { InternalTransferRequestService } from "./InternalTransferRequestService.service";
import { IInternalTransferRequest } from "./InternalTransferRequestUtils";

export class InternalTransferRequestStore extends InternalTransferRequestService {
    constructor() {
        super();
        makeObservable(this);
    }
    
    @observable
    public TransferDeatilsById: IInternalTransferRequest[] = [];
 
    @action('get all  Transfer Header Details')
    async getTransferHeaderDetailsStore(TransferHeaderDetailsEntityObject: any) {
        const res: any = await this.getTransferHeaderDetailsService(TransferHeaderDetailsEntityObject);
        var TransferHeaderDetailsListData = res.data.result;
        if (res.status === 200) {
            return TransferHeaderDetailsListData;
        }
    }
    @action('get all  Transfer Details by Id')
    async getTransferDetailsbyIdStore(TransferDetailsByIdEntityObject: any) {
        this.TransferDeatilsById = [];
        const res: any = await this.GetTransferDetailsByIdService(TransferDetailsByIdEntityObject);
        var TransferDeatilsByIdData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            this.TransferDeatilsById = TransferDeatilsByIdData;
        }
    }
    @action('Clear all  Transfer Details by Id')
    async ClearData (){
        this.TransferDeatilsById = [];
    }
}

export const InternalTransferRequestStoreCreation = new InternalTransferRequestStore();