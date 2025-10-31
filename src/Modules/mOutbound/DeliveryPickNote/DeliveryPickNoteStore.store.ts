import { action, makeObservable, observable } from "mobx";
import { DeliveryPickNoteService } from "./DeliveryPickNoteService.service";
import { DeliveryPickNoteHeaderEntityObject,
    DeliveryPickNoteEntityObject
} from './DeliveryUtils'

export class DeliveryPickNoteStore extends DeliveryPickNoteService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public DPNHeaderData: any = [];
    @observable 
    public PopupData:any=[];

    @action('get Delivery Pick Note Header Details')
    async GetDeliveryandPickNoteHeaderDetailsStore(DeliveryandPickNoteHeaderDetailsEntityObject: DeliveryPickNoteHeaderEntityObject) {
        const res: any = await this.GetDeliveryandPickNoteHeaderDetailsService(DeliveryandPickNoteHeaderDetailsEntityObject);
        var Getdata = JSON.parse(res.data.result);
        if (res.status === 200) {
            return  Getdata;
        }
    }
     @action('get Delivery Pick Note Details')
     async getDeliveryandPickNoteDetailsStore(DeliveryandPickNoteDetailsEntityObject: DeliveryPickNoteEntityObject) {
         const res: any = await this.getDeliveryandPickNoteDetailsService(DeliveryandPickNoteDetailsEntityObject);
         var Getdata = JSON.parse(res.data.result);
         if (res.status === 200) {
            this.DPNHeaderData = Getdata;
            return Getdata;
         }
     }
     @action('get Pick Popup Data')
     async OBDGetPickedItemsStore(PopupDataEntityObject: any) {
          
         const res: any = await this.OBDGetPickedItemsService(PopupDataEntityObject);
         var Getdata = JSON.parse(res.data.result);
         if (res.status === 200) {
            this.PopupData = Getdata;
            return Getdata;
         }
     }
}
export const DeliveryPickNoteStoreCreation = new DeliveryPickNoteStore();