import { action, makeObservable, observable } from "mobx";
import { DateFormatStoreCreation } from "../../../common/Stores/DateFormatStore.store";
import { EmployeeReturnListService } from "./EmployeeReturnListService.service";
import { IPOList,POListEntityObject } from "./EmployeeReturnListUtils";

export class EmployeeReturnListStore extends EmployeeReturnListService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public EmpList: IPOList[] = [];
    @observable
    public POList1: IPOList[] = [];

    @action('get all tenant data')
    async getPOListStore(POListEntityObject: POListEntityObject) {
        // 
        const res: any = await this.getPOListService(POListEntityObject);
        this.EmpList = JSON.parse(res.data.result);
        
    }
    @action('export all PO List data in excel')
    async POListExportStore(POListEntityObject: any) {
         
        const res: any = await this.getPOListService(POListEntityObject);
        var POListData = JSON.parse(res.data.entityObject.result);
        var tempData = []
         
        if (res.status === 200) {
            for (var i = 0; i < POListData.length; i++) {
                var StoreRefNos=  POListData[i].StoreRefNos
                tempData.push({
                    "Order Ref. No.": POListData[i].PONumber + ' [ ' + POListData[i].LineItemCount + ' ]',
                    "Account": POListData[i].AccountCode,
                    "Tenant Code": POListData[i].CompanyName,
                    "Supplier Code": POListData[i].SupplierCode,
                    "Order Type": POListData[i].POType,
                    "Order Date": DateFormatStoreCreation.DateFormat(POListData[i].PODate),
                    "Store Ref.No.": StoreRefNos,
                    "Status": POListData[i].StatusName               
                })
            }
            this.POList1 = tempData;
            return this.POList1;
        }
    }
}
export const EmployeeReturnListStoreCreation = new EmployeeReturnListStore();