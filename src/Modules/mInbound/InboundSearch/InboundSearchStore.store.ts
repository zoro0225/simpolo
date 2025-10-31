import { action, makeObservable, observable } from "mobx";
import { DateFormatStoreCreation } from "../../../common/Stores/DateFormatStore.store";
import { InboundSearchService } from "./InboundSearchService.service";

export class InboundSearchStore extends InboundSearchService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public InboundSearchData: any = [];
    @observable
    public NoofColumns: any;

    @action('get all Inbound data')
    async getInboundSearchStore(SearchInboundDataEntityObject: any) {
        const res: any = await this.getSearchInboundService(SearchInboundDataEntityObject);
        var SearchInboundData1 = JSON.parse(res.data.result);
        var SearchInboundData = SearchInboundData1.Table1;
        var tempData = []
         
        if (res.status === 200) {
            for (var i = 0; i < SearchInboundData.length; i++) {
                var ShipmentReceivedOn = SearchInboundData[i].ShipmentReceivedOn;
                var Offloadtime = SearchInboundData[i].Offloadtime;
                var ShipmentReceivedOn_Offloadtime = "";
                if (ShipmentReceivedOn === null || ShipmentReceivedOn === undefined) {
                    ShipmentReceivedOn = ""
                }
                else {
                    ShipmentReceivedOn = SearchInboundData[i].ShipmentReceivedOn === null ? "" : DateFormatStoreCreation.DateFormat(ShipmentReceivedOn);
                }
                if (Offloadtime === null || Offloadtime === undefined) {
                    Offloadtime = ""
                }
                else {
                    Offloadtime = ' / ' + SearchInboundData[i].Offloadtime;
                }
                ShipmentReceivedOn_Offloadtime = ShipmentReceivedOn + '' + Offloadtime;
                var PriorityLevelID = SearchInboundData[i].PriorityLevel;
                var PriorityLevel = "";
                if (PriorityLevelID === 0) {
                    PriorityLevel = "Normal"
                }
                else if (PriorityLevelID === 1) {
                    PriorityLevel = "Medium"
                }
                else if (PriorityLevelID === 2) {
                    PriorityLevel = "High"
                }
                else if (PriorityLevelID === 3) {
                    PriorityLevel = "Highest"
                }
                tempData.push({
                    RowNum: SearchInboundData[i].RowNum,
                    InboundID: SearchInboundData[i].InboundID,
                    StoreRefNo: SearchInboundData[i].StoreRefNo,
                    DocReceivedDate: SearchInboundData[i].DocReceivedDate,
                    ShipmentTypeID: SearchInboundData[i].ShipmentTypeID,
                    ShipmentExpectedDate: SearchInboundData[i].ShipmentExpectedOn,
                    NoofPackagesInDocument: SearchInboundData[i].NoofPackagesInDocument,
                    InboundStatusID: SearchInboundData[i].InboundStatusID,
                    SupplierName: SearchInboundData[i].SupplierName,
                    InboundStatus: SearchInboundData[i].InboundStatus,
                    ShipmentType: SearchInboundData[i].ShipmentType,
                    ReferedStoreIDs: SearchInboundData[i].ReferedStoreIDs,
                    InvoiceNumber: SearchInboundData[i].InvoiceNumber,
                    PONumber: SearchInboundData[i].PONumber,
                    GRNDoneBy: SearchInboundData[i].GRNDoneBy,
                    GRNNumber: SearchInboundData[i].GRNNumber,
                    LineCount: SearchInboundData[i].LineCount,
                    ShipmentReceivedOn: ShipmentReceivedOn_Offloadtime,
                    ShipmentVerifiedOn: SearchInboundData[i].ShipmentVerifiedOn,
                    Offloadtime: SearchInboundData[i].Offloadtime,
                    UniqueID: SearchInboundData[i].UniqueID,
                    TenantID: SearchInboundData[i].TenantID,
                    CompanyName: SearchInboundData[i].CompanyName,
                    Warehouse: SearchInboundData[i].Warehouse,
                    PriorityLevel: PriorityLevel,
                    OrderType: SearchInboundData[i].OrderType
                })
            }
            this.NoofColumns = SearchInboundData1.Table[0].NoofColumns;
            this.InboundSearchData = tempData;
            return tempData;
        }
    }
    @action('Export all Inbound data in Excel')
    async InboundSearchExportStore(SearchInboundDataEntityObject: any) {
        // 
        const res: any = await this.getSearchInboundService(SearchInboundDataEntityObject);
        var SearchInboundData1 = JSON.parse(res.data.result);
        var SearchInboundData = SearchInboundData1.Table1;
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < SearchInboundData.length; i++) {
                tempData.push({
                    "StoreRefNo": SearchInboundData[i].StoreRefNo,
                    "DocReceivedDate": SearchInboundData[i].DocReceivedDate === null ? "" : DateFormatStoreCreation.DateFormat(SearchInboundData[i].DocReceivedDate),
                    "ShipmentExpectedDate": SearchInboundData[i].ShipmentExpectedDate === null ? "" : DateFormatStoreCreation.DateFormat(SearchInboundData[i].ShipmentExpectedDate),
                    // "NoofPackagesInDocument": SearchInboundData[i].NoofPackagesInDocument,
                    "Supplier Code": SearchInboundData[i].SupplierName,
                    "InboundStatus": SearchInboundData[i].InboundStatus,
                    "ShipmentType": SearchInboundData[i].ShipmentType,
                    "InvoiceNumber": SearchInboundData[i].InvoiceNumber,
                    "Order Type": SearchInboundData[i].OrderType,
                    "PONumber": SearchInboundData[i].PONumber,
                    "GRNDoneBy": SearchInboundData[i].GRNDoneBy,
                    "SAP Ref. No.": SearchInboundData[i].GRNNumber,
                    "ShipmentReceivedOn": SearchInboundData[i].ShipmentReceivedOn === null || SearchInboundData[i].ShipmentReceivedOn === undefined ? "" : SearchInboundData[i].ShipmentReceivedOn,
                    "ShipmentVerifiedOn": SearchInboundData[i].ShipmentVerifiedOn === null || SearchInboundData[i].ShipmentVerifiedOn === undefined ? "" : SearchInboundData[i].ShipmentVerifiedOn,
                    "Ship.Rcvd.Dt./Offload Time": SearchInboundData[i].Offloadtime === null || SearchInboundData[i].Offloadtime === undefined ? "" : SearchInboundData[i].Offloadtime,
                    "Tenant Code" : SearchInboundData[i].CompanyName,
                    "WH Code": SearchInboundData[i].Warehouse
                })
            }
            this.NoofColumns = SearchInboundData1.Table[0].NoofColumns;
            return tempData;
        }
    }
    @action('ClearStore')
    async ClearStore() {
        this.InboundSearchData = [];
        this.NoofColumns = 0;
    }
}
export const InboundSearchStoreCreation = new InboundSearchStore();