import { action, makeObservable, observable } from "mobx";
import moment from "moment";
import { DateFormatStoreCreation } from "../../../common/Stores/DateFormatStore.store";
import { PODetailsService } from "./PODetailsServices.serivece";


export class PODetailsStore extends PODetailsService {
    constructor () {
        super();
        makeObservable(this);
    }

    @observable
    public SupplierInvoiceDetailsList: any = [];
    @observable
    public POMaterialDetailsList: any = [];
    @observable
    public SupplierInvoiceDetailsPopUpList: any = [];
    @observable
    public POMaterialDetailsListExport: any = [];
    
//// panel 2 Material Details Panel 

    @action('get PO Material Details  data')
    async getPoMaterialsDetailsListStore(POMaterialDetailsListEntityObject : any, MaterialMasterID:number) {
        this.POMaterialDetailsList = [];
        const res: any = await this.getPOMaterialDetailsListService(POMaterialDetailsListEntityObject);
        var Getdata = JSON.parse(res.data.result).Table;
        var tempData=[];
        if (res.status === 200) {
            for(var i = 0; i < Getdata.length; i++) {
                tempData.push({
                    MD_LineNumber:Getdata[i].LineNumber,
                    MD_MCode: Getdata[i].MCode,
                    MD_BUoM1: Getdata[i].PUoM + ' / ' + Getdata[i].PUoMQtY,
                    MD_BUoM: Getdata[i].PUoM ,
                    MD_BUoMQty:Getdata[i].PUoMQtY,
                    MD_KitPlannerID: Getdata[i].KitPlannerID,
                    MD_KitQty: Getdata[i].KitQty,
                    MD_POQuantity: Getdata[i].POQuantity,
                    MD_InvoiceIDs: Getdata[i].InvoiceIDs,
                    MD_PODetailsID:Getdata[i].PODetailsID,
                    MD_MaterialMasterID:Getdata[i].MaterialMasterID,
                    MD_BUoMID:Getdata[i].BUoMID,
                    MD_BatchNo_Static: Getdata[i].BatchNo_Static,
                    MD_ExpDate_Static: Getdata[i].ExpDate_Static,
                    MD_IsKitParent: Getdata[i].IsKitParent,
                    MD_KitCode: Getdata[i].KitCode,
                    MD_MaterialMaster_PUoMID:Getdata[i].MaterialMaster_PUoMID,
                    MD_MfgDate_Static:Getdata[i].MfgDate_Static,
                    MD_PUoM:Getdata[i].PUoM,
                    MD_PUoMID:Getdata[i].PUoMID,
                    MD_PUoMQtY:Getdata[i].PUoMQtY,
                    MD_ParameterName:Getdata[i].ParameterName,
                    MD_ProjectRefNo_Static:Getdata[i].ProjectRefNo_Static,
                    MD_RequirementNumber:Getdata[i].RequirementNumber,
                    MD_SerialNo_Static:Getdata[i].SerialNo_Static,
                    MD_Value:Getdata[i].Value,
                    MD_oempartno: Getdata[i].oempartno,
                    MD_Grade: Getdata[i].Grade
                })
            }
        }
        // if(MaterialMasterID) {
        //     var index = 0;
        //     if (tempData.length !== 0) {
        //         for(var j = 0; j < tempData.length; j++) {
        //             if(tempData[j].MD_MaterialMasterID === MaterialMasterID) {
        //                 index = j;
        //                 break;
        //             }
        //         }
        //         var Getdata1 = [];
        //         Getdata1.push(tempData[index]);
        //         this.POMaterialDetailsList = Getdata1;
        //     }
        // }
        // else {
            this.POMaterialDetailsList = tempData.reverse();
        // }
    }



    @action('get Supplier Invoice  Details')
    async getSupplierInvoiceDetailsListStore(SupplierInvoiceDetailsEntityObject : any) {
         
        this.SupplierInvoiceDetailsList = [];
        const res: any = await this.getSupplierInvoiceDetailsListService(SupplierInvoiceDetailsEntityObject);
        var getdata = JSON.parse(res.data.result);
         
        var tempData=[];
        if (res.status === 200) {
            for(var i = 0; i < getdata.length; i++) {
                tempData.push({
                   SID_InvoiceNumber: getdata[i].InvoiceNumber,
                   SID_InvoiceValue: getdata[i].InvoiceValue === 0 ?'':getdata[i].InvoiceValue,
                   SID_InvoiceDate: DateFormatStoreCreation.DateFormat(getdata[i].InvoiceDate),
                   SID_Code: getdata[i].Code,
                   SID_InvCountryofOrigin: getdata[i].InvCountryofOrigin,
                   SID_NoofPackages: getdata[i].NoofPackages=== 0 ?'':getdata[i].NoofPackages,
                   SID_GrossWeight: getdata[i].GrossWeight=== 0 ?'':getdata[i].GrossWeight,
                   SID_NetWeight: getdata[i].NetWeight=== 0 ?'':getdata[i].NetWeight,
                   SID_SupplierInvoiceID: getdata[i].SupplierInvoiceID,
                   SID_CurrencyID: getdata[i].CurrencyID,
                   SID_InvCountryofOriginID: getdata[i].InvCountryofOriginID,
                   SID_IsInInbound: getdata[i].IsInInbound,
                    Tcount: getdata[i].IsInInbound
                })
            }
            this.SupplierInvoiceDetailsList = tempData;
        }
    }
    @action('get popup table data')
    async getSupplierInvoiceMaterialListByPOIdStore(SupplierInvoiceDetailsEntityObject : any) {
         
        this.SupplierInvoiceDetailsPopUpList =[];
        const res: any = await this.getSupplierInvoiceMaterialListByPOIdService(SupplierInvoiceDetailsEntityObject);
        var getdata = JSON.parse(res.data.result).Table;
        var tempData=[];
      
        if (res.status === 200) {
            for(var i = 0; i < getdata.length; i++) {
                tempData.push({
                    InvoiceNumber: getdata[i].InvoiceNumber,
                    InvUoMQty: getdata[i].InvUoM + ' / '+ getdata[i].InvUoMQty,
                    InvoiceQuantity: getdata[i].InvoiceQuantity,
                    InvDiscountInPercentage: getdata[i].InvDiscountInPercentage,
                    UnitPrice: getdata[i].UnitPrice,
                    Tax: getdata[i].Tax,
                    StoreRefNo: getdata[i].StoreRefNo,
                    MfgDate : getdata[i].MfgDate === "" ? null : DateFormatStoreCreation.DateFormat(getdata[i].MfgDate),
                    ExpDate : getdata[i].ExpDate === "" ? null : DateFormatStoreCreation.DateFormat(getdata[i].ExpDate),
                    BatchNo: getdata[i].BatchNo,
                    MRP: getdata[i].MRP,
                    ProjectRefNo: getdata[i].ProjectRefNo,
                    SerialNo: getdata[i].SerialNo,
                    InboundID: getdata[i].InboundID,
                    InvCountryofOrigin: getdata[i].InvCountryofOrigin,
                    InvCountryofOriginID: getdata[i].InvCountryofOriginID,
                    IsInInbound : getdata[i].IsInInbound,
                    MaterialMaster_InvUoMID:getdata[i].MaterialMaster_InvUoMID,
                    PODetailsID:getdata[i].PODetailsID,
                    SupplierInvoiceDetailsID:getdata[i].SupplierInvoiceDetailsID,
                    SupplierInvoiceID:getdata[i].SupplierInvoiceID,
                    SupplierLot:getdata[i].HUSize  === null ? 0 : getdata[i].SupplierLot
                })
            }
            this.SupplierInvoiceDetailsPopUpList = tempData;
        }
    }
    
    @action('Export PO Material Details data in Excel')
    async PoMaterialsDetailsListExcelStore(ExcelDownloadEntityObject : any) {
         
        const res: any = await this.getPOMaterialDetailsExcelService(ExcelDownloadEntityObject);
        var Getdata = JSON.parse(res.data.result).Table;
        var Getdata1 = JSON.parse(res.data.result)
        var tempData=[];
      
      
        if (res.status === 200) {
            if(Getdata1===1) {
                return 1 
            }
            else {
                for(var i = 0; i < Getdata.length; i++) {

                       var date=Getdata[i]['InvoiceDate(dd/MM/yyyy)'].split("/")
                       var invdate=date[0] + "-"+date[1]+ "-" +date[2]

                //    moment().format(dateFormat)
                tempData.push({
                    "PONumber":Getdata[i].PONumber,
                    "LineNumber":Getdata[i].LineNumber,
                    "InvoiceNo": Getdata[i].InvoiceNo,
                    "SKU": Getdata[i].PartNo,
                    "Description": Getdata[i].Description,
                    "POQuantity": Getdata[i].POQuantity,
                    "InvoiceQuantity": Getdata[i].InvoiceQuantity,
                    "InvoiceDate(DD-MMM-YYYY)":  invdate ,
                    "GrossWeight(kg)": Getdata[i].GrossWeight,
                    "NetWeight(kg)": Getdata[i].NetWeight,
                    "NoOfPackages": Getdata[i].NoOfPackages,
                    "InvoiceValue": Getdata[i].InvoiceValue,
                    "Country": Getdata[i].Country,
                    "Currency": Getdata[i].Currency,
                    "InvoiceUoM": Getdata[i].InvoiceUoM,
                    "InvoiceUoMQty": Getdata[i].InvoiceUoMQty,
                    "UnitPrice": Getdata[i].UnitPrice,
                    "MfgDate(DD-MMM-YYYY)": Getdata[i]['MfgDate(DD-MMM-YYYY)'],
                    "ExpDate(DD-MMM-YYYY)": Getdata[i]['ExpDate(DD-MMM-YYYY)'],
                    "BatchNo": Getdata[i].BatchNo,
                    "ProjectRefNo": Getdata[i].ProjectRefNo,
                    "SerialNo": Getdata[i].SerialNo,
                    "MRP": Getdata[i].MRP,
                    "SupplierLot": Getdata[i].SupplierLot
                    })
                }
                return tempData;              
            }
        }
    }
    @action('ClearStore')
    async ClearStore() {
        this.SupplierInvoiceDetailsList = []
        this.POMaterialDetailsList = []
    }
}

export const PODetailsStoreCreation = new PODetailsStore();
