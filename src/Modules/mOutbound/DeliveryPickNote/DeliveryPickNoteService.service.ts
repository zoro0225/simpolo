import { SIMPOLO_END_POINT } from './../../../Auth/Api/Endpoint';
import { Service } from './../../../common/axiosSetup';
import { DeliveryPickNoteHeaderEntityObject,
    DeliveryPickNoteEntityObject
} from './DeliveryUtils'

export class DeliveryPickNoteService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }

    async GetDeliveryandPickNoteHeaderDetailsService(DeliveryandPickNoteHeaderDetailsEntityObject: DeliveryPickNoteHeaderEntityObject) {
        // 
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/GetDeliveryNoteHeader', DeliveryandPickNoteHeaderDetailsEntityObject)
    }
     async getDeliveryandPickNoteDetailsService(DeliveryandPickNoteDetailsEntityObject: DeliveryPickNoteEntityObject) {
         return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/GetPickList', DeliveryandPickNoteDetailsEntityObject)
     }
    async OBDGetPickedItemsService(LabelEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/GetPickedItems', LabelEntityObject)
    }
    async InsertPickItemService(InsertPickItemEntityObject: any) {
          
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/InsertPickItem', InsertPickItemEntityObject)
    }
    async DeletePickitemService(DeletePickitemEntityObject: any) {
          
        return await this.Service.post(SIMPOLO_END_POINT, 'Outbound/DeletePickitem', DeletePickitemEntityObject)
    }
}