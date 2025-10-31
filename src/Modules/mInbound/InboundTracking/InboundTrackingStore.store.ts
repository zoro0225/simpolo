import { action, makeObservable, observable } from "mobx";
import { InboundTrackingService } from "./InboundTrackingService.service";
import { DateFormatStoreCreation } from './../../../common/Stores/DateFormatStore.store'

export class InboundTrackingStore extends InboundTrackingService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public InTransitList: any = [];
    @observable
    public ExpectedList: any = [];
    @observable
    public QCPendingList: any = [];
    @observable
    public PutAwayPendingList: any = [];
    @observable
    public GRNCompletedList: any = [];
    @observable
    public ShipmentReceivedList: any = [];
    @observable
    public InProcessList: any = [];
    @observable
    public ShipmentVerificationPending: any = [];
    @observable
    public Count: any = [];

    @action('get all InTransit data')
    async getInTransitStore(InTransitEntityObject: any) {
        const res: any = await this.getInTransitService(InTransitEntityObject);
        var InTransitListData = JSON.parse(res.data.result).Table;
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < InTransitListData.length; i++) {
                tempData.push({
                    InboundID: InTransitListData[i].InboundID,
                    StoreRefNo: InTransitListData[i].StoreRefNo,
                    ShipmentType: InTransitListData[i].ShipmentType,
                    DocReceivedDate:DateFormatStoreCreation.DateFormat(InTransitListData[i].DocReceivedDate),
                    SupplierName: InTransitListData[i].SupplierName,
                    ClearanceCompany: InTransitListData[i].ClearanceCompany,
                    PriorityLevel: InTransitListData[i].PriorityLevel,
                    PriorityDateTime: InTransitListData[i].PriorityDateTime,
                    ShipmentLocation: InTransitListData[i].ShipmentLocation,
                    IsRTRPublished: InTransitListData[i].IsRTRPublished,
                    ReferedStores: InTransitListData[i].ReferedStores,
                    WHCode:InTransitListData[i].WHCode,
                    LineCount: InTransitListData[i].LineCount,
                    TenantID: InTransitListData[i].TenantID,
                    CompanyName: InTransitListData[i].CompanyName,
                    InboundStatus: InTransitListData[i].InboundStatus,
                    TodayCount: InTransitListData[i].TodayCount,
                    ResourcePath: InTransitListData[i].ResourcePath === undefined ? "" : InTransitListData[i].ResourcePath,
                    ResourcePath1: InTransitListData[i].ResourcePath1 === undefined ? "" : InTransitListData[i].ResourcePath1,
                })
            }
            this.InTransitList = tempData;
            return tempData
        }
    }

    @action('get all Expected data')
    async getExpectedListStore(ExpectedListEntityObject: any) {
        const res: any = await this.getExpectedListService(ExpectedListEntityObject);
        var ExpectedListData = JSON.parse(res.data.result).Table;
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < ExpectedListData.length; i++) {
                tempData.push({
                    InboundID: ExpectedListData[i].InboundID,
                    StoreRefNo: ExpectedListData[i].StoreRefNo,
                    ShipmentType: ExpectedListData[i].ShipmentType,
                    DocReceivedDate: DateFormatStoreCreation.DateFormat(ExpectedListData[i].DocReceivedDate),
                    SupplierName: ExpectedListData[i].SupplierName,
                    ClearanceCompany: ExpectedListData[i].ClearanceCompany,
                    PriorityLevel: ExpectedListData[i].PriorityLevel,
                    PriorityDateTime: ExpectedListData[i].PriorityDateTime,
                    ShipmentLocation: ExpectedListData[i].ShipmentLocation,
                    IsRTRPublished: ExpectedListData[i].IsRTRPublished,
                    ShipmentExpectedDate: DateFormatStoreCreation.DateFormat(ExpectedListData[i].ShipmentExpectedDate),
                    InboundStatusID: ExpectedListData[i].InboundStatusID,
                    IsChargesRequired: ExpectedListData[i].IsChargesRequired,
                    NoofPackagesInDocument: ExpectedListData[i].NoofPackagesInDocument,
                    ReferedStores: ExpectedListData[i].ReferedStores,
                    WHCode: ExpectedListData[i].WHCode,
                    GrossWeight: ExpectedListData[i].GrossWeight,
                    ProjectedVehicleDetails: ExpectedListData[i].ProjectedVehicleDetails,
                    LineCount: ExpectedListData[i].LineCount,
                    TenantID: ExpectedListData[i].TenantID,
                    CompanyName: ExpectedListData[i].CompanyName,
                    InboundStatus: ExpectedListData[i].InboundStatus,
                    TodayCount: ExpectedListData[i].TodayCount,
                    ResourcePath: ExpectedListData[i].ResourcePath === undefined ? "" : ExpectedListData[i].ResourcePath,

                })
            }
            switch (ExpectedListEntityObject.INBPanelId) {
                case 1:
                    this.ExpectedList = tempData;
                    break;
                case 2:
                    this.ShipmentReceivedList = tempData;
                    break;
                case 3:
                    this.QCPendingList = tempData;
                    break;
                case 4:
                    this.PutAwayPendingList = tempData;
                    break;
                case 5:
                    this.GRNCompletedList = tempData;
                    break;
                default:
                    this.ExpectedList = JSON.parse(res.data.result).Table;
                    this.ShipmentReceivedList = JSON.parse(res.data.result).Table1;
                    this.GRNCompletedList = JSON.parse(res.data.result).Table2;
                    this.QCPendingList = JSON.parse(res.data.result).Table3;
                    this.PutAwayPendingList = JSON.parse(res.data.result).Table4;
                    return JSON.parse(res.data.result);
            }
        }
    }

    @action('get all InProcess data')
    async getInProcessListStore(InProcessListEntityObject: any) {
        // 
        const res: any = await this.getInProcessListService(InProcessListEntityObject);
        var InProcessListData = JSON.parse(res.data.result).Table;
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < InProcessListData.length; i++) {
                // 
                tempData.push({
                    InboundID: InProcessListData[i].InboundID,
                    StoreRefNo: InProcessListData[i].StoreRefNo,
                    ShipmentType: InProcessListData[i].ShipmentType,
                    DocReceivedDate: DateFormatStoreCreation.DateFormat(InProcessListData[i].DocReceivedDate),
                    SupplierName: InProcessListData[i].SupplierName,
                    ClearanceCompany: InProcessListData[i].ClearanceCompany,
                    PriorityLevel: InProcessListData[i].PriorityLevel,
                    PriorityDateTime: InProcessListData[i].PriorityDateTime,
                    ShipmentLocation: InProcessListData[i].ShipmentLocation,
                    IsRTRPublished: InProcessListData[i].IsRTRPublished,
                    ShipmentExpectedDate:DateFormatStoreCreation.DateFormat(InProcessListData[i].ShipmentExpectedDate),
                    ShipmentReceivedOn:DateFormatStoreCreation.DateFormat(InProcessListData[i].ShipmentReceivedOn),
                    InboundStatusID:InProcessListData[i].InboundStatusID,
                    UniqueID:InProcessListData[i].UniqueID,
                    ReferedStores: InProcessListData[i].ReferedStores,
                    WHCode:InProcessListData[i].WHCode,
                    LineCount: InProcessListData[i].LineCount,
                    TenantID: InProcessListData[i].TenantID,
                    CompanyName: InProcessListData[i].CompanyName,
                    InboundStatus: InProcessListData[i].InboundStatus,
                    TodayCount: InProcessListData[i].TodayCount,
                    ResourcePath: InProcessListData[i].ResourcePath === undefined ? "" : InProcessListData[i].ResourcePath,
                    IsShipmentDelayed: InProcessListData[i]?.IsShipmentDelayed
                })
            }
            this.InProcessList = tempData;
            return tempData
        }
    }    

    
   @action('Export all Expected data in Excel')
   async ExpectedListExcelStore(ExpectedListEntityObject: any) {
      //  
       const res: any = await this.getExpectedListService(ExpectedListEntityObject);
       var ExpectedListData = JSON.parse(res.data.result).Table;
       var tempData = []
       if (res.status === 200) {
           for (var i = 0; i < ExpectedListData.length; i++) {
               tempData.push({
                "Store Ref. No.": ExpectedListData[i].StoreRefNo,
                "Shipment Type": ExpectedListData[i].ShipmentType,
                "Doc. Rcvd. Date": DateFormatStoreCreation.DateFormat(ExpectedListData[i].DocReceivedDate),
                "Shipment Expected":DateFormatStoreCreation.DateFormat(ExpectedListData[i].ShipmentExpectedDate),
                "Tenant": ExpectedListData[i].CompanyName,
                "Supplier": ExpectedListData[i].SupplierName,
                "WH Code": ExpectedListData[i].WHCode,
                "Status": ExpectedListData[i].InboundStatus
               })
           }
           return tempData
       }
   }
   @action('export all InProcess data in excel')
    async InProcessListExcelStore(InProcessListEntityObject: any) {
        // 
        const res: any = await this.getInProcessListService(InProcessListEntityObject);
        var InProcessListData = JSON.parse(res.data.result).Table;
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < InProcessListData.length; i++) {
                // 
                tempData.push({
                    "Store Ref. No.": InProcessListData[i].StoreRefNo,
                    "Shipment Type": InProcessListData[i].ShipmentType,
                    "Doc. Rcvd. Date": DateFormatStoreCreation.DateFormat(InProcessListData[i].DocReceivedDate),
                    "Shipment Exp. Dt.":DateFormatStoreCreation.DateFormat(InProcessListData[i].ShipmentExpectedDate),
                    "Ship. Rcvd. Dt.":DateFormatStoreCreation.DateFormat(InProcessListData[i].ShipmentReceivedOn),
                    "WH Code": InProcessListData[i].WHCode,
                    "Supplier": InProcessListData[i].SupplierName,
                    "Status": InProcessListData[i].InboundStatus,
                })
                
            }
            return tempData;
        }
    }
    @action('export all InTransit data in excel')
    async InTransitExcelStore(InTransitEntityObject: any) {  
        const res: any = await this.getInTransitService(InTransitEntityObject);
        var InTransitListData = JSON.parse(res.data.result).Table;
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < InTransitListData.length; i++) {
                tempData.push({
                    "Store Ref. No.": InTransitListData[i].StoreRefNo,
                    "Shipment Type": InTransitListData[i].ShipmentType,
                    "Doc. Rcvd. Date": DateFormatStoreCreation.DateFormat(InTransitListData[i].DocReceivedDate),
                    "Tenant": InTransitListData[i].CompanyName,
                    "Supplier": InTransitListData[i].SupplierName,
                    "WH Code": InTransitListData[i].WHCode,
                })
            }
            return tempData;
        }
    }

    @action('get all Verification Pending data')
    async getShipmentVerificationPendingStore(ShipmentVerificationPendingEntityObject: any) {
        const res: any = await this.getShipmentVerificationPendingService(ShipmentVerificationPendingEntityObject);
        var ShipmentVerificationPendingdata = JSON.parse(res.data.result);
        var tempData = []
        var ShipmentVerificationPendingData = ShipmentVerificationPendingdata.Table;
        if (res.status === 200) {
            for (var i = 0; i < ShipmentVerificationPendingData.length; i++) {
                tempData.push({
                    InboundID: ShipmentVerificationPendingData[i].InboundID,
                    StoreRefNo: ShipmentVerificationPendingData[i].StoreRefNo,
                    ShipmentType: ShipmentVerificationPendingData[i].ShipmentType,
                    DocReceivedDate: DateFormatStoreCreation.DateFormat(ShipmentVerificationPendingData[i].DocReceivedDate),
                    SupplierName: ShipmentVerificationPendingData[i].SupplierName,
                    ClearanceCompany: ShipmentVerificationPendingData[i].ClearanceCompany,
                    PriorityLevel: ShipmentVerificationPendingData[i].PriorityLevel,
                    PriorityDateTime: ShipmentVerificationPendingData[i].PriorityDateTime,
                    ShipmentLocation: ShipmentVerificationPendingData[i].ShipmentLocation,
                    IsRTRPublished: ShipmentVerificationPendingData[i].IsRTRPublished,
                    ShipmentExpectedDate: DateFormatStoreCreation.DateFormat(ShipmentVerificationPendingData[i].ShipmentExpectedDate),
                    ShipmentReceivedOn: DateFormatStoreCreation.DateFormat(ShipmentVerificationPendingData[i].ShipmentReceivedOn),
                    InboundStatusID: ShipmentVerificationPendingData[i].InboundStatusID,
                    UniqueID: ShipmentVerificationPendingData[i].UniqueID,
                    ReferedStores: ShipmentVerificationPendingData[i].ReferedStores,
                    WHCode: ShipmentVerificationPendingData[i].WHCode,
                    LineCount: ShipmentVerificationPendingData[i].LineCount,
                    TenantID: ShipmentVerificationPendingData[i].TenantID,
                    CompanyName: ShipmentVerificationPendingData[i].CompanyName,
                    InboundStatus: ShipmentVerificationPendingData[i].InboundStatus,
                    TodayCount: ShipmentVerificationPendingData[i].TodayCount,
                    ResourcePath: ShipmentVerificationPendingData[i].ResourcePath === undefined ? "" : ShipmentVerificationPendingData[i].ResourcePath,
                })
            }
            this.ShipmentVerificationPending = tempData;
            return tempData
        }
    }

    @action('get all Verification Pending Export data')
    async getShipmentVerificationPendingExportStore(ShipmentVerificationPendingEntityObject: any) {
        const res: any = await this.getShipmentVerificationPendingService(ShipmentVerificationPendingEntityObject);
        var ShipmentVerificationPendingdata = JSON.parse(res.data.result);
        var tempData = []
        var ShipmentVerificationPendingData = ShipmentVerificationPendingdata.Table;
        if (res.status === 200) {
            for (var i = 0; i < ShipmentVerificationPendingData.length; i++) {
                tempData.push({
                    "Store Ref No": ShipmentVerificationPendingData[i].StoreRefNo,
                    "Shipment Type": ShipmentVerificationPendingData[i].ShipmentType,
                    "Doc Received Date": DateFormatStoreCreation.DateFormat(ShipmentVerificationPendingData[i].DocReceivedDate),
                    "Tenant": ShipmentVerificationPendingData[i].CompanyName,
                    "Supplier": ShipmentVerificationPendingData[i].SupplierName,
                    "WH Code": ShipmentVerificationPendingData[i].WHCode
                })
            }
            return tempData;
        }
    }
}
export const InboundTrackingStoreCreation = new InboundTrackingStore();