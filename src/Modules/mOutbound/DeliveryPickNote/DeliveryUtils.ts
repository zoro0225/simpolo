export interface IDeliveryPickNote {
    dropdownData: any,
    visible: boolean,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    POQtyArray: any,
    PrinterID: any,
    OutboundNumber: string,
    WHCode: string,
    CustomerName: string,
    RequestedBy: string,
    City: string,
    DeliveryDate: string,
    TenantName: string,
    FormatNumber: string,
    AreaSalesManager: string,
    Discount: string,
    OBDNumber: string,
    MCode: string,
    loading: boolean;
    PickQuantity: number,
    P_AssignID: number,
    P_AssignedQuantity: number,
    P_BUoM: string
    P_BUoMQty: number
    P_BatchNo: string
    P_CartonCode: string
    P_CustPONumber: string
    P_Discount: number
    P_ExpDate: string
    P_HUNo: number
    P_HUSize: number
    P_InvoiceNo: string
    P_IsDamaged: string
    P_IsVLPDPicking: string
    P_LineNumber: number
    P_Location: string
    P_LocationID: number
    P_MCode: string
    P_MDescription: string
    P_MRP: string
    P_MUOM: string
    P_MUoMQty: number
    P_MaterialMasterID: number
    P_MfgDate: string
    P_OEMPartNo: string
    P_OutboundID: string
    P_ProjectRefNo: string
    P_SODetailsID: number
    P_SOHeaderID: number
    P_SONumber: string
    P_SOQuantity: number
    P_SUOM: string
    P_SUOMQTY: number
    P_TenantID: number
    P_TenantName: string
    P_TotalVolume: string
    P_UoMID: number
    P_obddate: string
    P_obdnumber: string
    P_pickedqty: number
    P_serialno: string
    TotalAssignedQuantity: number
    TotalPickedQuantity: number
    TableData: boolean
    date:string
    Table: any
  Table1: any,
  DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    PickedID:number
}
export type DeliveryPickNoteHeaderEntityObject = {
    OutboundID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
export type DeliveryPickNoteEntityObject = {
    OutboundID: number,
    MCode: string,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}