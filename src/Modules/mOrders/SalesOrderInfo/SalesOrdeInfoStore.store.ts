import { action, makeObservable, observable } from "mobx";
import { DateFormatStoreCreation } from "../../../common/Stores/DateFormatStore.store";
import { SalesOrderInfoService } from "./SalesOrderInfoService.service";
import { ISaleOrderInfo } from "./SalesOrderInfoUtils";

export class SalesOrderInfoStore extends SalesOrderInfoService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public CustomerIndentDetailsList: ISaleOrderInfo[] = [];
    @observable
    public MaterialDetailsList: ISaleOrderInfo[] = [];

    @action('get Customer Indent Details data')
    async getCustomerIndentDetailsStore(CustomerIndentEntityObject: any) {
        const res: any = await this.getCustomerIndentDetailsService(CustomerIndentEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    CID_CustomerPOID: getData[i].CustomerPOID,
                    CID_CustPONumber: getData[i].CustPONumber,
                    CID_CustPODate: DateFormatStoreCreation.DateFormat(getData[i].CustPODate),
                    CID_CurrencyID: getData[i].CurrencyID,
                    CID_Code: getData[i].Code,
                    CID_ExchangeRate: getData[i].ExchangeRate,
                    CID_CustPOValue: getData[i].CustPOValue,
                    CID_CreatedBy: getData[i].CreatedBy,
                    CID_IsInOutbound: getData[i].IsInOutbound,
                })
            }
            this.CustomerIndentDetailsList = tempData;
        }
    }
    @action('get Material Details data')
    async getMaterialDetailsStore(MaterialDetailsEntityObject: any) {
        const res: any = await this.getMaterialDetailsService(MaterialDetailsEntityObject);
        var MaterialDetails = JSON.parse(res.data.result);
        var tmpData = [];
        if (res.status === 200) {
            for (var i = 0; i < MaterialDetails.length; i++) {
                tmpData.push({
                    MD_BUoM: MaterialDetails[i].BUoM,
                    MD_BUoMID: MaterialDetails[i].BUoMID,
                    MD_BUoMQty: MaterialDetails[i].BUoMQty,
                    MD_BUoMIDQty: MaterialDetails[i].BUoM + ' / ' + MaterialDetails[i].BUoMQty,
                    MD_BatchNo: MaterialDetails[i].BatchNo,
                    MD_BatchNo_Static: MaterialDetails[i].BatchNo_Static,
                    MD_BondNo: MaterialDetails[i].BondNo,
                    MD_CalibrationDate: MaterialDetails[i].CalibrationDate,
                    MD_CalibrationDueDate: MaterialDetails[i].CalibrationDueDate,
                    MD_CheckOBDStatus: MaterialDetails[i].CheckOBDStatus,
                    MD_StorageLocationCode: MaterialDetails[i].Code,
                    MD_CustPONumber: MaterialDetails[i].CustPONumber,
                    MD_CustPOQuantity: MaterialDetails[i].CustPOQuantity,
                    MD_CustPOUoM: MaterialDetails[i].CustPOUoM,
                    MD_CustPOUoMID: MaterialDetails[i].CustPOUoMID,
                    MD_CustPOUoMQty: MaterialDetails[i].CustPOUoMQty,
                    MD_CustPOUoMIDQty: MaterialDetails[i].CustPOUoM + ' / ' + MaterialDetails[i].CustPOUoMQty,
                    MD_CustomerPOID: MaterialDetails[i].CustomerPOID,
                    MD_IsInOutbound: MaterialDetails[i].IsInOutbound,
                    MD_DeliveryPoint: MaterialDetails[i].DeliveryPoint,
                    MD_EndofLifeDate: MaterialDetails[i].EndofLifeDate,
                    MD_ExpDate: MaterialDetails[i].ExpDate,
                    MD_ExpDate_Static: MaterialDetails[i].ExpDate_Static,
                    MD_GEN_MST_Address_ID: MaterialDetails[i].GEN_MST_Address_ID,
                    MD_InvoiceDate: MaterialDetails[i].InvoiceDate,
                    MD_InvoiceNo: MaterialDetails[i].InvoiceNo,
                    MD_IsInJob: MaterialDetails[i].IsInJob,
                    MD_IsKitParent: MaterialDetails[i].IsKitParent,
                    MD_JobNo: MaterialDetails[i].JobNo,
                    MD_KitCode: MaterialDetails[i].KitCode,
                    MD_KitPlannerID: MaterialDetails[i].KitPlannerID,
                    MD_KitPlannerID1: MaterialDetails[i].KitPlannerID1,
                    MD_KitQty: MaterialDetails[i].KitQty,
                    MD_LicenseNo: MaterialDetails[i].LicenseNo,
                    MD_LineNumber: MaterialDetails[i].LineNumber,
                    MD_MCode: MaterialDetails[i].MCode,
                    MD_MDescription: MaterialDetails[i].MDescription,
                    MD_MRP: MaterialDetails[i].MRP,
                    MD_MRP_Static: MaterialDetails[i].MRP_Static,
                    MD_MaterialMasterID: MaterialDetails[i].MaterialMasterID,
                    MD_MaterialMaster_CustPOUoMID: MaterialDetails[i].MaterialMaster_CustPOUoMID,
                    MD_MaterialMaster_SUoMID: MaterialDetails[i].MaterialMaster_SUoMID,
                    MD_MfgDate: MaterialDetails[i].MfgDate,
                    MD_MfgDate_Static: MaterialDetails[i].MfgDate_Static,
                    MD_Nolicense: MaterialDetails[i].Nolicense,
                    MD_OEMBatchNo: MaterialDetails[i].OEMBatchNo,
                    MD_Parm1: MaterialDetails[i].Parm1,
                    MD_Plant: MaterialDetails[i].Plant,
                    MD_ProjectRefNo: MaterialDetails[i].ProjectRefNo,
                    MD_ProjectRefNo_Static: MaterialDetails[i].ProjectRefNo_Static,
                    MD_SODetailsID: MaterialDetails[i].SODetailsID,
                    MD_SODiscountInPercentage: MaterialDetails[i].SODiscountInPercentage,
                    MD_SOQuantity: MaterialDetails[i].SOQuantity,
                    MD_SUoM: MaterialDetails[i].SUoM,
                    MD_SUoMID: MaterialDetails[i].SUoMID,
                    MD_SUoMQty: MaterialDetails[i].SUoMQty,
                    MD_SUoMIDQty: MaterialDetails[i].SUoM + ' / ' + MaterialDetails[i].SUoMQty,
                    MD_SerialNo: MaterialDetails[i].SerialNo,
                    MD_SerialNo_Static: MaterialDetails[i].SerialNo_Static,
                    MD_StockType: MaterialDetails[i].StockType,
                    MD_StorageLocationID: MaterialDetails[i].StorageLocationID,
                    MD_TESTMSP: MaterialDetails[i].TESTMSP,
                    MD_UnitPrice: MaterialDetails[i].UnitPrice,
                    MD_VATCode: MaterialDetails[i].VATCode,
                    MD_VintageNo: MaterialDetails[i].VintageNo,
                    MD_oempartno: MaterialDetails[i].oempartno,
                    MD_Code: MaterialDetails[i].Code
                })
            }
            this.MaterialDetailsList = tmpData;
        }
    }
    @action('get all Outward data')
    async getOutwardOrderHeaderDetailsStore(OutwardOrderHeaderDetailsEntityObject: any) {
        const res: any = await this.getOutwardOrderHeaderDetailsService(OutwardOrderHeaderDetailsEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            return getData;
        }
    }
    @action('Save Update Outward Order Header')
    async SaveUpdateOutwardOrderHeaderStore(SaveUpdateOutwardOrderHeaderEntityObject: any) {
        const res: any = await this.SaveUpdateOutwardOrderHeaderService(SaveUpdateOutwardOrderHeaderEntityObject);
        if (res.status === 200) {
            return res;

        }
    }
}
export const SalesOrderInfoStoreCreation = new SalesOrderInfoStore();