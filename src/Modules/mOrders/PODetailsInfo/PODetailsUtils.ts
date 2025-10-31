export interface IKeyValueData {
    key: number,
    value: string
}
export interface IPODetails {
    selectedKey: number;
    spin_loading: boolean;
    excelData: any;
    loading: boolean;
    visible: boolean;
    POHeaderID: number,
    PONumber: string,
    PODate: string,
    POStatusID: number,
    StatusName: string,
    POTypeID: number,
    POType: string,
    SupplierID: number,
    SupplierName: string,
    RequestedBy: number,
    CurrencyID: number,
    Currency: string,
    CreatedBy: number,
    TenantID: number,
    TenantName: string,
    IsActive: number,
    CompanyName: string,
    IsReceived: number,
    TotalValue: number,
    DateRequested: string,
    DateDue: string,
    Instructions: string,
    Remarks: string,
    MaterialMasterID: number,
    MCode: string,
    Material: string,
    LineNumber: number,
    MMID: number,
    CreatedOn:string,

    SM_MaterialMasterID: number,
    SM_MCode: string,
    CountryMasterID: number,
    CountryName: string,
    /////////////
    MD_visible: boolean,
    MD_loading: boolean,
    MD_LineNumber: number,
    MD_MCode: string,
    MD_BUoM: string,
    MD_BUoMQty: number,
    MD_BUoM1: string,
    MD_KitPlannerID: number,
    MD_KitQty: number,
    MD_POQuantity: number,
    MD_InvoiceIDs: string,
    MD_PODetailsID: number,
    MD_MaterialMasterID: number,
    MD_BUoMID: number,
    MD_BatchNo_Static: number,
    MD_ExpDate_Static: string,
    MD_IsKitParent: string,
    MD_KitCode: string,
    MD_MaterialMaster_PUoMID: number,
    MD_MfgDate_Static: string,
    MD_PUoM: string,
    MD_PUoMID: number,
    MD_PUoMQtY: number,
    MD_ParameterName: string,
    MD_ProjectRefNo_Static: string,
    MD_RequirementNumber: number,
    MD_SerialNo_Static: string,
    MD_Value: string,
    MD_oempartno: number,
    MD_POHeaderID: number,
    MD_StoreParameterIDS: string,
    MD_StoreParameterValues: string,
    MD_PODetailsIDs_A: any,
    MD_PODetailsIDs: string,
    DeleteMessage: string
    DeleteMessageTitle:string
    /////////////
    MSID_visible: boolean,
    MSID_InvoiceNumber: string,
    MSID_InvUoMQty: string,
    MSID_InvoiceQuantity: number,
    MSID_InvDiscountInPercentage: number,
    MSID_UnitPrice: number,
    MSID_Tax: number,
    MSID_HUSize:number,
    MSID_StoreRefNo: string,
    MSID_MfgDate: string,
    MSID_ExpDate: string,
    MSID_BatchNo: string,
    MSID_MRP: number,
    MSID_ProjectRefNo: string,
    MSID_SerialNo: string,
    MSID_InboundID: number,
    MSID_InvCountryofOrigin: string,
    MSID_InvCountryofOriginID: number,
    MSID_IsInInbound: number,
    MSID_MaterialMaster_InvUoMID: number,
    MSID_POType: string,
    MSID_PODetailsID: number,
    MSID_SupplierInvoiceDetailsID: number,
    MSID_SupplierInvoiceID: number,
    SupplierInvoiceDetailsIDs_SID: any,
    SIDids_SID: string,
    LineNumber_P2: number,
    SupplierInvoiceID_P2: number,
    MSID_SupplierLot:string
    ////////////////
    SID_visible: boolean,
    SID_loading: boolean,
    SID_InvoiceNumber: string,
    SID_InvoiceValue: number,
    SID_InvoiceDate: string,
    SID_Code: string,
    SID_InvCountryofOrigin: string,
    SID_NoofPackages: number,
    SID_GrossWeight: number,
    SID_NetWeight: number,
    SID_SupplierInvoiceID: number,
    SID_CurrencyID: number,
    SID_InvCountryofOriginID: number,
    SID_IsInInbound: number,
    SODetailsIDs_P3: any,
    SOIds_P3: string
    SIDMaterialDetailsDeleteConfirmationShow: boolean
    SIDetailsDeleteConfirmationShow:boolean
    ///////
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string
    ////
    MfgDateIsTrue: boolean,
    ExpDateIsTrue: boolean,
    SerialNoIsTrue: boolean,
    BatchNoIsTrue: boolean,
    MRPIsTrue: boolean,
    ProjectRefNoIsTrue: boolean,
    Pdfdata:any,
    ExcelClear: boolean
    // DeleteConfirmationShow:boolean,
    // DeleteMessage:string,
    // DeleteMessageTitle:string,
    // SupplierInvoiceDetailsIDs:string
    //////////////////
    
    OrderTypeDropDown:IKeyValueData[],
    TenantDropDown:IKeyValueData[],
    SupplierDropDown:IKeyValueData[],
    CurrencyDropDown:IKeyValueData[],
    PartNoDropDown:IKeyValueData[],
    MaterialDropDown:IKeyValueData[],
    POUoMQtyDropDown:IKeyValueData[],
    KitDropDown:IKeyValueData[],
    SID_CountryDropDown:IKeyValueData[],
    SID_CurrencyDropDown:IKeyValueData[],
    InvoiceDropDown:IKeyValueData[],
    InvUoMQtyDropDown:IKeyValueData[],
}

export type DeleteSupplierInvoiceEntityObject = {
    SupplierInvoiceDetailsIDs: string,
    UpdatedBy: number
}
export type DeleteSupplierInvoiceEntityObject_SID = {
    SupplierInvoiceDetailsIDs: string,
    POHeaderID: number,
    SupplierInvoiceID: number,
    UpdatedBy: number,
    LineNumber: number
}

export type PODetailsInfoEntityObject = {
    DataJson: string,
    AccountID: number,
    suppliercode: string,
    POHeaderID: number,
    PONumber: string,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,

}
export type CancelPOEntityObject = {
    POHeaderID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
export type DeleteMaterialDetailsEntityObject = {
    PODetailsIDs: string,
    UpdatedBy: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}