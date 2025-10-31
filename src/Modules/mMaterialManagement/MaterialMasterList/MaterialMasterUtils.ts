export interface IMaterialMaster {
    //NoofColumns: any
    TotalCount: number,
    MaterialMasterList: any

}
export interface IKeyValueData {
    key: number,
    value: string
}

export interface IDetailsProps {
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    CustomerID: number;
    TenantID: number;
    TenantName: string;
    searchText: string;
    SupplierName: string;
    SupplierID: number;
    materialmasterid: number;
    MCode: string;
    MTypeDesc: string;
    MTypeID: number;
    MDescription: string;
    TenantDropdownData: IKeyValueData[];
    SupplierDropdownData: IKeyValueData[];
    MaterialDropdownData: IKeyValueData[];
    MaterialTypeDropdownData: IKeyValueData[];
    LabelDropdownData: IKeyValueData[];
            LabelTypeID: number,
            LabelType: string,
            printdesc:string,
    PageSize: number,
    PageIndex: number
    visible: boolean,
    PTypeID: number,
    P_MfgDate: string,
    P_ExpDate: string,
    P_BatchNo: string,
    P_MRP: number,
    P_PrintQuantity: number,
    P_HUNo: number,
    P_HUSize: number,
    P_PrintersIPAddress: number,
    P_PrintersPort: number,
    P_InstalledPrinter: number,
    P_DefaultPrinter: number,
    P_SelectLable: number,
    P_SerialNo: string,
    P_ProjectRefNo: string,
    PTypeID_Value: string,
    LTypeID_Value: string,
    SelectPrintType: string,
    SelectLType: string,
    textDisable: boolean,
    spin_loading: boolean
    PrintersDropdownData: any,
    PrinterName: string,
    PrinterIP: string,
    WarehouseID: number,
    PrintersPort: number
}

export type TenantEntityObject = {
    prefix: string,
    AccountID: number,
    TenantID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}

export type SupplierEntityObject = {
    prefix: string,
    AccountID: number,
    TenantID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}

export type MaterialDataEntityObject = {
    prefix: string,
    SupplierID: number,
    TenantID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
export type ImportExcelEntityObject = {
    DataJson: string,
    UserID: number,
    AccountID: number,
    TenantId: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
export type ExcelDataJSon = {
    PartNumber: string,
    OEMPartNumber: string,
    MaterialType: string,
    ProductCategory: string,
    StorageCondition: string,
    ItemDescriptionShort: string,
    ItemDescriptionLong: string,
    BUoM: string,
    BUoM_Quantity: number,
    MUoM: string,
    MUoM_Quantity: number,
    SupplierCode: string,
    TenantCode: string,
    MLength: number,
    MWidth: number,
    MHeight: number,
    MWeight: number,
    GroupCode: string,
    CapacityPerBin: number,
    TenantName: string,
    SupplierName: string,
    MCodeAlternativenumber: string,
    MCodeAlternative2: string,
    IsActive: number,
    IsDeleted: number,
    CreatedBy: number,
    UpdatedBy: number
}

