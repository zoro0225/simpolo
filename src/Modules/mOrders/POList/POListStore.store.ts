import { action, makeObservable, observable } from "mobx";
import { DateFormatStoreCreation } from "../../../common/Stores/DateFormatStore.store";
import { POListService } from "./POListService.service";
import { IPOList,POListEntityObject } from "./POListUtils";

export class POListStore extends POListService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public POList: IPOList[] = [];
    @observable
    public POList1: IPOList[] = [];

    @action('get all tenant data')
    async getPOListStore(POListEntityObject: POListEntityObject) {
        // 
        const res: any = await this.getPOListService(POListEntityObject);
        var POListData = JSON.parse(res.data.result);
        var tempData = []
         
        //  //console.log(POListData);
        if (res.status === 200) {
            if (POListData.Table.length !== 0) {
                // for (var i = 0; i < POListData.length; i++) {
                //     var StoreRefNos=  POListData[i].StoreRefNos
                //     // if(StoreRefNos !== undefined && StoreRefNos !== null && StoreRefNos !== '') {
                //     //     StoreRefNos = StoreRefNos.slice(3)
                //     // }
                //     tempData.push({
                //         PONumber: POListData[i].PONumber + ' [ ' + POListData[i].LineItemCount + ' ]',
                //         Account: POListData[i].Account,
                //         TenantCode: POListData[i].TenantCode,
                //         SupplierCode: POListData[i].SupplierCode,
                //         POType: POListData[i].POType,
                //         PODate: DateFormatStoreCreation.DateFormat(POListData[i].PODate),
                //         StoreRefNos: StoreRefNos,
                //         StatusName: POListData[i].StatusName,
                //         POHeaderID: POListData[i].POHeaderID,
                //         TenantID: POListData[i].TenantID,
                //         TenantName: POListData[i].TenantName,
                //         CompanyName: POListData[i].CompanyName,
                //         AccountCode: POListData[i].AccountCode,
                //         Coordinator: POListData[i].Coordinator,
                //         SupplierName: POListData[i].SupplierName,
                //         POTax: POListData[i].POTax,
                //         DateDue: POListData[i].DateDue,
                //         IsActive: POListData[i].IsActive,
                //         IsDeleted: POListData[i].IsDeleted,
                //         Department: POListData[i].Department,
                //         Division: POListData[i].Division
                //     })
                // }
                this.POList = POListData.Table;
                return 1
            }
            else {
                this.POList = [];
                return 0
            }
            
        }
    }
    @action('export all PO List data in excel')
    async POListExportStore(POListEntityObject: any) {
         
        const res: any = await this.getPOListService(POListEntityObject);
        var POListData = JSON.parse(res.data.result).Table;
        var tempData = []
         
        if (res.status === 200) {
            for (var i = 0; i < POListData.length; i++) {
                var StoreRefNos=  POListData[i].StoreRefNos
                tempData.push({
                    "Order Ref. No.": POListData[i].PONumber + ' [ ' + POListData[i].LineItemCount + ' ]',
                    "Tenant": POListData[i].CompanyName,
                    "Supplier": POListData[i].SupplierCode,
                    "Order Type": POListData[i].POType,
                    "Order Date": DateFormatStoreCreation.DateFormat(POListData[i].PODate),
                    "Store Ref. No.": POListData[i].StoreRefNos,
                    "Status": POListData[i].StatusName               
                })
            }
            this.POList1 = tempData;
            return this.POList1;
        }
    }
}
export const POListStoreCreation = new POListStore();