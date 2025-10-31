export interface IKeyValueData {
  key: number,
  value: string
}
export interface IOutboundRevert {
  show: boolean,
  loading: boolean;
  visible: boolean;
  Line: number,
  Part_Number: number,
  SO: number,
  UOM: string,
  Order_Qty: number,
  Location: number,
  Pallet: number,
  Assigned_Qty: number,
  AssignedID: number,
  Batch_No: number,
  Mfg_Date: string,
  Exp_Date: string,
  MRP: number,
  Serial_No: number,
  Project_Ref_No: number,
  Picked_Qty: number,
  RTypeID: number,
  RevertQty: number,
  RevertStatus: string,
  WHDropdownData: IKeyValueData[],
  TenantDropdownData: IKeyValueData[],
  WarehouseID: number,
  WHCode: string,
  TenantID: number,
  TenantName: string,
  StatusID: number,
  FromDate: string,
  ToDate: string,
  CategoryID: number,
  SearchText: string,
  PageSize: number,
  PageIndex: number,
  sticky_show: boolean,
  sticky_type: string,
  sticky_title: string,
  sticky_message: string,
  DeliveryDocDate: string,
  AlertConfirmationShow: boolean,
  AlertMessage: string,
  AlertMessageTitle: string,
  AlertConfirmationShow1: boolean,
  AlertMessage1: string,
  AlertMessageTitle1: string,
  DeliveryStatusId: number,
  OutboundId: number,
  OBDNumber: string,
  DeliveryStatusTypeID: number,
  TableData: any,
  SODetailsid: number,
  HUSize: number,
  BatchNo: string,
  MfgDate: string,
  ExpDate: string,
  SerialNo: string,
  ProjectRefNo: string,
  ReasonID: number
  DeliveryTypeID: number
  Picking_Revert_Columns:any
}


export type OBDRevertListEntityObject = {
  OutboundID: number,
  // SODetailsID: number
  // Quantity: number,
  CreatedBy: number,
  AssignedID: number,
  RevertTypeID: number,
  RevertQty: number
}