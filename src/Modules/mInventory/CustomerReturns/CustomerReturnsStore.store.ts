import { action, makeObservable, observable } from "mobx";
import { CustomerReturnsService } from "./CustomerReturnsService.service";
import { ICustomerReturns } from "./CustomerReturnsUtils";

export class CustomerReturnsStore extends CustomerReturnsService {
    constructor() {
        super();
        makeObservable(this);
    }

    @action('get all Customer Returns data')
    async getCustomerReturnsStore(CustomerReturnsEntityObject: any) {
        const res: any = await this.getCustomerReturnsService(CustomerReturnsEntityObject);
        var tempData:any = [];
        var obj:any = [];
        if(res.status === 200) {
            tempData = JSON.parse(res.data.entityObject.result);
            for(var i = 0; i < tempData.length; i++) {
                obj.push({
                    BatchNo: tempData[i].BatchNo,
                    ExpDate: tempData[i].ExpDate,
                    KitPlannerID: tempData[i].KitPlannerID,
                    LineNumber: tempData[i].LineNumber,
                    MCode: tempData[i].MCode,
                    MRP: tempData[i].MRP,
                    MaterialMasterID: tempData[i].MaterialMasterID,
                    MaterialMaster_IUoMID: tempData[i].MaterialMaster_IUoMID,
                    MfgDate: tempData[i].MfgDate,
                    OEMPartNo: tempData[i].OEMPartNo,
                    PickedQuantity: tempData[i].PickedQuantity,
                    ProjectRefNo: tempData[i].ProjectRefNo,
                    Remaining: tempData[i].Remaining,
                    ReturnQty: 0,//tempData[i].ReturnsQty,
                    SerialNo: tempData[i].SerialNo,
                    UniqueID: tempData[i].UniqueID
                })
            }
            return obj;
        }
        else {
            return tempData;
        }
    }
}
export const CustomerReturnsStoreCreation = new CustomerReturnsStore();