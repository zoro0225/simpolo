import { action, makeObservable, observable } from "mobx";
import { OutboundTrackingService } from './OutboundTrackingService.service';
import { DateFormatStoreCreation } from "../../../common/Stores/DateFormatStore.store";


export class OutboundTrackingStore extends OutboundTrackingService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public PendingOBDsVLPDCreationData: any = [];
    @observable
    public PickNCheckPendingData: any = [];
    @observable
    public PGIPendingData: any = [];
    @observable
    public DeliveriesPendingData: any = [];
    @observable
    public PODPendingData: any = [];
    //Panel 1 Get
    @action('get  PendingOBDsVLPDCreation data')
    async getPendingOBDsVLPDCreationStore(PendingOBDsVLPDCreationEntityObject: any) {         
        const res: any = await this.getPendingOBDsVLPDCreationService(PendingOBDsVLPDCreationEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            this.PendingOBDsVLPDCreationData = getData;
            return getData;
        }
        else return []
    }
    //Panel 2 Get
    @action('get PickNCheckPending data')
    async getPickNCheckPendingStore(PickNCheckPendingEntityObject: any) {         
        const res: any = await this.getPickNCheckPendingService(PickNCheckPendingEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {             
            this.PickNCheckPendingData = getData;
            return getData;
        }
        else return []
    }
    //Panel 3 Get
    @action('get PGIPending data')
    async getPGIPendingDataStore(PGIPendingDataEntityObject: any) {
        const res: any = await this.getPGIPendingDataService(PGIPendingDataEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            this.PGIPendingData = getData;
            return getData;
        }
        else return []
    }
    //Panel 4 Get   
    @action('get DeliveriesPending data')
    async getDeliveriesPendingDataStore(DeliveriesPendingDataEntityObject: any) {
        const res: any = await this.getDeliveriesPendingDataService(DeliveriesPendingDataEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            this.DeliveriesPendingData = getData;
            return getData;
        }
        else return []
    }
    //Panel 5 Get
    @action('get PODPending data')
    async getPODPendingDataStore(PODPendingEntityObject: any) {
        const res: any = await this.getPODPendingDataService(PODPendingEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            this.PODPendingData = getData;
            return getData;
        }
        else return []
    }
    //Panel 1 Export
    @action('Export Pending OBD data')
    async getPendingOBDsVLPDCreationExportStore(DeliveriesPendingDataEntityObject: any) {         
        const res: any = await this.getPendingOBDsVLPDCreationService(DeliveriesPendingDataEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "Delivery Doc No.": getData[i].OBDNumberRefNo,
                    "Delivery Doc Type": getData[i].DocumentType,
                    "Delivery Doc Date": getData[i].OBDDate,
                    "Tenant Code": getData[i].TenantName,
                    "Customer Code": getData[i].CustomerName,
                    "Request By": getData[i].RequestedBy,
                    "Warehouse": getData[i].Warehouse
                })
            }
        }
        return tempData;
    }
    //Panel 2 Export
    @action('Export PickNCheckPending data')
    async getPickNCheckPendingExportStore(PickNCheckPendingEntityObject: any) {
         
        const res: any = await this.getPickNCheckPendingService(PickNCheckPendingEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "Delv. Doc. No.": getData[i].OBDNumberRefNo,
                    "Delv. Doc. Type": getData[i].DocumentType,
                    "Delv. Doc. Date": getData[i].OBDDate,
                    "Customer": getData[i].CustomerName,
                    "Requested By": getData[i].RequestedBy,
                    "Warehouse": getData[i].Warehouses
                })
            }
        }
        return tempData;
    }
    //Panel 3 Export
    @action('Export PGIPending data')
    async PGIPendingDataExportStore(PGIPendingDataEntityObject: any) {
        const res: any = await this.getPGIPendingDataService(PGIPendingDataEntityObject);
         
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "Delivery Doc No.": getData[i].OBDNumberRefNo,
                    "Delivery Doc Type": getData[i].DocumentType,
                    "Delivery Doc Date": getData[i].OBDDate,
                    "Tenant Code": getData[i].TenantName,
                    "Customer Code": getData[i].CustomerName,
                    "WH Code": getData[i].WHCode,
                    "Requested by": getData[i].RequestedBy,
                    "Received by PGI date": getData[i].OBDDate,
                    "Time": getData[i].PriorityDateTime
                })
            }
        }
        return tempData;
    }
    //Panel 4 Export
    @action('Export POD Pending data')
    async getPODPendingDataExportStore(DeliveriesPendingDataEntityObject: any) {
         
        const res: any = await this.getPODPendingDataService(DeliveriesPendingDataEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "Delv. Doc. No.": getData[i].OBDNumber,
                    "Delv. Doc. Type": getData[i].DocumentType,
                    "Delv. Doc. Date": getData[i].OBDDate,
                    "Customer": getData[i].CustomerName,
                    "Requested By": getData[i].RequestedBy,
                    "Delivery Date": DateFormatStoreCreation.DateFormat(getData[i].DeliveryDate),
                    "Delivery Time": getData[i].DeliveryDate.slice(11, 18),
                    "Warehouse": getData[i].WHCode,
                    "POD Note Rcvd. / Delv. Dt. /Driver":  getData[i].PGIDoneOn,
                    "Pick Note": `Pick Note [${getData[i].LineCount}]`,
                })
            }
        }
        return tempData;
       // OutboundID		OBDDate	IsDNPublished	CustomerName	DocumentType	RequestedBy	TenantName	DeliveryStatusID	PGIDoneOn	PriorityLevel	PriorityDateTime	IsPODReceived	DocumentTypeID	DeliveryDate	DriverName	ReferedStores	WHCode	DocumentTypeID	LineCount	LineCount1	TodayCount
    }
    //Panel 5 Export
    @action('Export Delivery Pending data')
    async getDeliveriesPendingDataExportStore(DeliveriesPendingDataExportEntityObject: any) {
         
        const res: any = await this.getDeliveriesPendingDataService(DeliveriesPendingDataExportEntityObject);
       
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "Delivery Doc No.": getData[i].OBDNumberRefNo,
                    "Delv. Doc. Type": getData[i].DocumentType,
                    "Delv. Doc. Date": getData[i].OBDDate,
                    "Customer": getData[i].CustomerName,
                    "Requested By": getData[i].RequestedBy,
                    "Delivery Date" :getData[i].PGIDoneOn,
                    "Warehouse": getData[i].WHCode
                })
            }
        } 
        return tempData;
    }
    // Count 
    @action('get Outbound Tracking Count')
    async GetOBDPEndingCountStore(GetOBDPEndingCountEntityObject: any) {
         
        const res: any = await this.GetOBDPEndingCountService(GetOBDPEndingCountEntityObject);
        var tempData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return tempData;
        }
    }
}

export const OutboundTrackingStoreCreation = new OutboundTrackingStore();