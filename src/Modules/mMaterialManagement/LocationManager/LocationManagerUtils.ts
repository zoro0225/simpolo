export interface IRackData extends IItemData {
    show: boolean;
    RackID: number;
    ItemsList: IItemData[];
    dropdownData: IKeyValueData[],
    WareHouseID: number,
    WHCode: string,
    LocationZoneID: number,
    LocationZoneCode: string,
    Account: string,
    CTypeID: number,
    PTypeID: number,
    LTypeID: number,
    MaterialMasterID: number,
    CompanyName: string,
    LocationTypeID: number,
    TenantID: number
    From_Rack: string,
    From_Level: string,
    From_Column: number,From_Bin: number,
    To_Rack: string
    To_Level: string
    To_Column: number,
    To_Bin: number,
    To_WidthCm: number,
    To_Height: number,
    To_Length: number,
    To_MaxWt: number,
    visible: boolean,
    visibleModify: boolean,
    visibleBulkModify: boolean,
    visibleBulkPrint: boolean,
    ID: number,
    Value: string,
    VALUE1: string,
    ValueFR: string,
    ValueTR: string,
    ValueFL: string,
    ValueTL: string,
    ValueTB: string,
    GetBinDataByBinID: number,
    SupplierID: number,
    Supplier: string,
    ValueFB: string,
    ValueFC: string,
    ValueTC: string,
    WidthCm: number,
    Height: number,
    Length: number,
    MaxWt: number,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    LocationIDs: string,
    LocationIDsArray: any,
    Rack: string,
    Column1: string,
    Level1: string,
    SelectedBinID: number,
    SelectedBinIDArray: any,
    SelectedBinIDs: string,
    Bin_MaxWt: number,
    Bin_Height: number,
    Bin_Length: number,
    Bin_Width: number,
    Bin_LocationID: number,
    Bin_IsMixedMaterialOK: number,
    Bin_IsActive: number,
    Bin_IsQuarantine: number,
    Bin_IsFastMoving: boolean,
    Bin_TenantID: string,
    Bin_TenantName: string,
    Bin_LocationTypeID: number,
    Bin_SupplierName: string,
    Bin_MCode: string,
    Bin_SupplierID: number,
    Bin_FixedMaterialMasterID: number,
    Bin_SupplierList: string,
    Bin_Location: string,

    //////////

    FromRackID: number,
    FromRackValue: string,
    ToRackID: number,
    ToRackValue: string,

    FromLevelID: number,
    FromLevelValue: string,
    ToLevelID: number,
    ToLevelValue: string

    FromColumnID: number,
    FromColumnValue: string,
    ToColumnID: number,
    ToColumnValue: string,

    FromBinID: number,
    FromBinValue: string,
    ToBinID: number,
    ToBinValue: string,
    BinPrint: string,

    btn_class: string,
    blue: boolean,
    ActiveMixedMaterial: boolean,
    ActiveQuarantineMaterial: boolean,
    ActiveLocationMaterial: boolean,
    ActiveFastMove: boolean,
    SelectLocationType: string,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    SelectedBinFullLocation: string,
    SelectedBinDisplayFullLocation:string,
    SElectedBinFullLocationArray: any,
    SElectedDisplayFullLocationArray:any,
    SelectedBinCodeArrayIDs: string,
    SelectedBinDispalyCodeArrayIDs:string,
    SelectedDisplayArrayIDs:string


    WarehouseDropdownData : IKeyValueData[],
    ZoneDropdownData : IKeyValueData[],
    TenantDropdownData:IKeyValueData[],
    PartNumberDropdownData:IKeyValueData[],

    FromRackDropdownData:IKeyValueData[],
    FromLevelDropdownData:IKeyValueData[],
    FromColumnDropdownData:IKeyValueData[],
    FromBinDropdownData:IKeyValueData[],
    ToRackDropdownData:IKeyValueData[],
    ToLevelDropdownData:IKeyValueData[],
    ToColumnDropdownData:IKeyValueData[],
    ToBinDropdownData:IKeyValueData[],
    CNL_TenantDropdownData:IKeyValueData[],
    CNL_SupplierDropdownData:IKeyValueData[],
    
    M_TenantDropdownData:IKeyValueData[],
    M_SupplierDropdownData:IKeyValueData[],


    BM_RackDropdownData:IKeyValueData[],
    BM_LevelDropdownData:IKeyValueData[],
    BM_ColumnDropdownData:IKeyValueData[],
    BM_TenantDropdownData:IKeyValueData[],
    BM_SupplierDropdownData:IKeyValueData[],
    LabelDropdownData: IKeyValueData[],
    LabelTypeID:number,
      LabelType:string,
      printdesc:string,
    tenantbarcodetypeid: number

    PrintersDropdownData: any,
    PrinterName: string,
    PrinterIP: string,
    BCIsVNATypeID: number,
    PrintersPort: number
    PTypeID_Value: string,
    SelectPrintType: string,
}
export interface IItemData extends IColumnList {
    RackName: string;
    ColumnList: IColumnList[];
}
export interface IColumnList extends ILevelList {
    ColumnName: string;
    LevelList: ILevelList[];
}
export interface ILevelList extends IbinList {
    LevelName: string;
    bindata: string
    binList: IbinList[];
}

export interface IbinList {
    LevelList: any;
    Account: string
    BinName: number
    FullLocation: string,
    DisplayCode:string,
    IsActive: number
    IsFastMoving: boolean
    IsMixedMaterialOK: number
    IsQuarantine: number
    LocationID: string
    MCode: string
    Status: number
    Suppliers: string
    Tenant: string
    Zone: string
    binRepdata: string
    bindata: string
    BulkShowError: boolean
}
export interface Ibindata {
    LevelList: any;
    Account: string
    BinName: number
    FullLocation: string
    IsActive: number
    IsFastMoving: boolean
    IsMixedMaterialOK: number
    IsQuarantine: number
    LocationID: string
    MCode: string
    Status: number
    Suppliers: string
    Tenant: string
    TenantID: string
    Zone: string
    binRepdata: string
    bindata: string
}
interface IKeyValueData {
    key: number,
    value: string,

}
export interface ILocationManager {
}

export type GetSingleBinDetailsEntityObject = {
    Locations: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,

}

export type SinglePrintEntityObject = {
    Location: string
}
export type GetColumnAndLevelbulkEntityObject = {
    ZoneID: number,
    Rack: string,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}

export type WarehousesEntityObject = {
    AccountID: number,
    UserTypeID: number,
    UserID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
    //prefix: "",
}

export type BinPrintEntityObject = {
    ZoneID: number,
    Rack: string,
    Col: string,
    Lev: string,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}