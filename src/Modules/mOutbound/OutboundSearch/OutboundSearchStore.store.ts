import { action, makeObservable, observable } from "mobx";
import { DateFormatStoreCreation } from "../../../common/Stores/DateFormatStore.store";
import { OutboundSearchService } from './OutboundSearchService.service';


export class OutboundSearchStore extends OutboundSearchService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public OutboundSearchData: any = [];
    public TotalRecords: any = []

    @action('get Search Outbound data')
    async getOutboundSearchStore(OutboundSearchEntityObject: any) {
        
        const res: any = await this.getOutboundSearchService(OutboundSearchEntityObject);
        var getData = JSON.parse(res.data.result);
        // var tempData = [];
        // var tempdata1=[]
        if (res.status === 200) {
            this.OutboundSearchData = getData.Table1;
            this.TotalRecords = getData.Table;
            //     for (var i = 0; i < getData.length; i++) {
             
            //         tempData.push ({
            //             CustPONumber : getData[i].CustPONumber,
            //             CustomerName : getData[i].CustomerName,
            //             DeliveryDate :getData[i].DeliveryDate === null ? "" :DateFormatStoreCreation.DateFormat(getData[i].DeliveryDate) ,
            //             DeliveryStatus : getData[i].DeliveryStatus,
            //             DocumentTypeID : getData[i].DocumentTypeID,
            //             ERP_OBDRefNUmber: getData[i].ERP_OBDRefNUmber,
            //             InitiatedOn : getData[i].InitiatedOn,
            //             InvoiceNo_ERP: getData[i].InvoiceNo_ERP,
            //             IsDNPublished : getData[i].IsDNPublished,
            //             OBDDate :getData[i].OBDDate === null ? "" : DateFormatStoreCreation.DateFormat(getData[i].OBDDate),
            //             OBDNumber : getData[i].OBDNumber,
            //             OutboundID : getData[i].OutboundID,
            //             PGIDoneBy : getData[i].PGIDoneBy,
            //             PGIDone : getData[i].PGIDoneOn === null ? "":DateFormatStoreCreation.DateFormat(getData[i].PGIDoneOn)+'/'+getData[i].PGIUser ,
            //             PGINumber: getData[i].PGINumber,
            //             RowNum: getData[i].RowNum,
            //             SONumber : getData[i].SONumber,
            //             TenantName : getData[i].TenantName,
            //             Warehouse : getData[i].Warehouse,
                    
            //         })
            //     }
            
            //     for (let j = 0; j < getData.length; j++) {
            //         tempdata1.push ({
            //             "OutboundID" : getData[j].OutboundID,
            //             "DelvDocNo" : getData[j].OBDNumber,
            //             'DelvDocType' : getData[j].DocumentTypeID,
            //             // LineCount : getData[i].LineCount,
            //             // InitiatedOn : getData[i].InitiatedOn,
            //             'Customer' : getData[j].CustomerName,
            //             "Warehouse" : getData[j].Warehouse,
            //             'DelvDocDate' :getData[j].DelvDocDate === null ? "" : DateFormatStoreCreation.DateFormat(getData[j].OBDDate),
            //             'DeliveryDate' :getData[j].DeliveryDate === null ? "" :DateFormatStoreCreation.DateFormat(getData[j].DeliveryDate) ,
            //              'PGIDone' : getData[j].PGIDoneOn === null ? "":DateFormatStoreCreation.DateFormat(getData[j].PGIDoneOn)+'/'+getData[j].PGIUser,

            //             'SONumber' : getData[j].SONumber,
            //             'DeliveryStatus' : getData[j].DeliveryStatus,
            //             'AWBNo' : getData[j].AWBNo,
            //             'Courier' : getData[j].Courier,
            //             'DueDate' :getData[j].DueDate === null ? "" :DateFormatStoreCreation.DateFormat(getData[j].DueDate),
            //         })
            //     }
            //     this.OutboundSearchData = tempData;
            //     this.ExcelData = tempdata1;
            return getData.Table
        }
    }
    @action('get OutboundGenaratedSlips')
    async OutboundGenaratedSlipsstor(OutboundSearchEntityObject: any) {
        
        const res: any = await this.OutboundGenaratedSlips(OutboundSearchEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.entityObject.result);
            
            var tempdata: any = []
            if (getData.length === 0) {
                return [];
            }
            else {
                // for (let i = 0; i < getData.length; i++) {
                //     tempdata.push({
                //         AWBNo: getData[i].AWBNo,
                //         Address: getData[i].Address,
                //         Courier: getData[i].Courier,
                //         CustomerName: getData[i].CustomerName,
                //         MobileNo: getData[i].MobileNo,
                //         Notes: getData[i].Notes,
                //         SODate: getData[i].SODate,
                //         SONumber: getData[i].SONumber,
                //         ZipCode: getData[i].ZipCode,
                //         TenantCode: getData[i].TenantCode,
                //         PackingSlipNo: getData[i].PackingSlipNo,
                //         SKU: getData[i].SKU,
                //         UoM: getData[i].UoM,
                //         PackedQty: getData[i].PackedQty,
                //         skudetail:getData[i].skudetail
                //     })
                // }
                return getData
            }
        }
        

        
    }
    @action('Export data')
    async OutboundSearchExportStore(OutboundSearchEntityObject: any) {
         
        const res: any = await this.getOutboundSearchService(OutboundSearchEntityObject);
        var getData = JSON.parse(res.data.result).Table1;
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "Delv. Doc. No.": getData[i].OBDNumber,
                    "Type": getData[i].DocumentType,
                    "Customer": getData[i].CustomerName,
                    "Warehouse": getData[i].Warehouse,
                    "SAP PGI No.": getData[i].SAP_PGIRefNo,
                    "PO No.": getData[i].PONumber,
                    "Vehicle No.": getData[i].VehicleNumber,
                    "SAP Invoice No.": getData[i].InvoiceNo_ERP,
                    "SAP OBD No.": getData[i].ERP_OBDRefNUmber,
                    "Delv. Doc. Date": getData[i].OBDDate === null ? "" : DateFormatStoreCreation.DateFormat(getData[i].OBDDate),
                    "PGI Date/Done By": getData[i].PGIDoneOn === null ? "" : getData[i].PGIDoneOn.slice(0, 10) + "/" + getData[i].PGIDoneBy,
                    // "PGI Done By": getData[i].PGIDoneBy,
                    "Delivery Date": getData[i].DeliveryDate,
                    "SO Number": getData[i].SONumber,
                    "Status": getData[i].DeliveryStatus
                })
            }
        }
        return tempData;
    }

    @action('Clear data')
    async ClearStore() {
    this.OutboundSearchData = [];
    this.TotalRecords = []
    }
}

export const OutboundSearchStoreCreation = new OutboundSearchStore();