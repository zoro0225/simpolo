import { action, makeObservable, observable } from "mobx";
import { OutboundDetailsServiceReport } from "./OutboundDetailsReportService.service";
export class OutboundDetailsReportStore extends OutboundDetailsServiceReport {
  constructor() {
    super();
    makeObservable(this);
  }
  @observable
  public OutboundSummaryReturns: any[] = [];

  @action("Get outboundary Table Data ")
  async GetWarehouseOperatorDataStore(OutboundSummaryServiceEntityObj: any) {
    const res: any = await this.OutboundSummaryService(
      OutboundSummaryServiceEntityObj
    );
    var getData = JSON.parse(res.data.result);
    if (res.status === 200) {
      this.OutboundSummaryReturns = getData;
      return getData.length ? getData[0].TotalRecords : 0;
    }
  }

  @action("Export outboundary Data in Excel")
  async WarehouseOperatorDataExportStore(OutboundSummaryServiceEntityObj: any) {
    const res: any = await this.OutboundSummaryService(
      OutboundSummaryServiceEntityObj
    );
    var getData = JSON.parse(res.data.result);
    var tempdata = [];
    if (res.status === 200) {
      if (getData.length) {
        if (getData.length) {
          for (let i = 0; i < getData.length; i++) {
            tempdata.push({
              "WH Code": getData[i].WHCode,
              "Tenant Code": getData[i].TenantCode,
              "Order Type": getData[i].OrderType,
              "Customer": getData[i].CustomerName,
              "SO Number": getData[i].SONumber,
              "OBD No.": getData[i].OBDNumber,
              "OBD Status": getData[i].DeliveryStatus,
              "Shipment Type": getData[i].ShipmentType,
              "SKU": getData[i].MCode,
              "Description": getData[i].MDescription,
              "SLOC": getData[i].Code,
              "Label Date": getData[i].MfgDate?.split('T')[0],
              "Exp Date": getData[i].ExpDate?.split('T')[0],
              "Serial No.": getData[i].SerialNo,
              "Batch No.": getData[i].BatchNo,
              "Project Ref No.": getData[i].ProjectRefNo,
              "MRP": getData[i].MRP,
              "Invoice Qty": getData[i].InvoiceQty,
              "Released Qty": getData[i].AssignedQty,
              "Picked Qty.": getData[i].PickedQty,
              "Sorting Qty.":getData[i].SortingQty,
              "Loaded Qty.":getData[i].LoadQty,
              "PGI Qty.": getData[i].PGIQuantity,
              "Delivery Doc. Date": getData[i].DeliveryDocTime?.split('T')[0],
              "PGI Updated Time": getData[i].PGIUpdatedTime,
              "Vehicle No.": getData[i].VehicleNumber,
            });
          }
        }
      }
      return tempdata ? tempdata : [];
    }
  }
  @action("ClearStore")
  async ClearStore() {
    this.OutboundSummaryReturns = [];
  }
}

export const OutboundDetailsStoreCreation = new OutboundDetailsReportStore();
