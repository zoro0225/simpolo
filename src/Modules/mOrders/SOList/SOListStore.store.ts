import { action, makeObservable, observable } from "mobx";
import { DateFormatStoreCreation } from "../../../common/Stores/DateFormatStore.store";
import { SOListService } from "./SOListService.service";
import { ISOList } from "./SOListUtils";

export class SOListStore extends SOListService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public SOList: ISOList[] = [];
    @observable
    public SOList1: ISOList[] = [];

    @action('get all tenant data')
    async getSOListStore(SOListEntityObject: any) {
         
        const res: any = await this.getSOListService(SOListEntityObject);
        var SOListData = JSON.parse(res.data.result);
        var tempData = []
        // //console.log(SOListData);
        if (res.status === 200) {
            if (SOListData.length !== 0) {
                for (var i = 0; i < SOListData.length; i++) {
                    var LineItemCount = SOListData[i].LineItemCount === null ? 0 : SOListData[i].LineItemCount;
                    tempData.push({
                        SOHeaderID: SOListData[i].SOHeaderID,
                        TenantID: SOListData[i].TenantID,
                        TenantName: SOListData[i].TenantName,
                        TenantCode: SOListData[i].TenantCode,
                        Account: SOListData[i].Account,
                        AccountCode: SOListData[i].AccountCode,
                        SONumber: SOListData[i].SONumber + ' [ ' + LineItemCount + ' ]',
                        CustomerName: SOListData[i].CustomerName,
                        CustomerCode: SOListData[i].CustomerCode,
                        Currency: SOListData[i].Currency,
                        sodate: SOListData[i].sodate === null ? "" : DateFormatStoreCreation.DateFormat(SOListData[i].sodate),
                        ProjectCode: SOListData[i].ProjectCode,
                        StatusName: SOListData[i].StatusName,
                        SOType: SOListData[i].SOType,
                        UserName: SOListData[i].UserName,
                        IsActive: SOListData[i].IsActive,
                        Department: SOListData[i].Department,
                        Division: SOListData[i].Division,
                        OBDNumbers: SOListData[i].OBDNumbers,
                        OBDNumbers1: SOListData[i].OBDNumbers1,
                        LineItemCount: SOListData[i].LineItemCount,
                        channelid: SOListData[i].channelid
                    })
                }
                this.SOList = tempData;
                return 1
            }
            else {
                this.SOList = [];
                return 0
            }
        }
    }
    @action('export all tenant data in Excel')
    async SOListExcelStore(SOListEntityObject: any) {
         
        const res: any = await this.getSOListService(SOListEntityObject);
        var SOListData = JSON.parse(res.data.result);
        var tempData = []
        // //console.log(SOListData);
        if (res.status === 200) {
            for (var i = 0; i < SOListData.length; i++) {
                var LineItemCount = SOListData[i].LineItemCount === null ? 0 : SOListData[i].LineItemCount;
                tempData.push({
                    "Outward Number": SOListData[i].SONumber + ' [ ' + LineItemCount + ' ]',
                    "Tenant": SOListData[i].TenantCode,
                    "Customer": SOListData[i].CustomerCode,
                    "Order Date": SOListData[i].sodate === null ? "" : DateFormatStoreCreation.DateFormat(SOListData[i].sodate),
                    "Outward Type": SOListData[i].SOType,
                    "OBD Numbers": SOListData[i].OBDNumbers,
                    "Status": SOListData[i].StatusName        
                })
            }
            this.SOList1 = tempData;
            return this.SOList1;
        }
    }
}
export const SOListStoreCreation = new SOListStore();