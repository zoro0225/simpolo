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
    TenantID: number;
    TenantName: string;
    MaterialmasterID: number;
    MCode: string;
    TenantDropdownData: IKeyValueData[];
    MaterialDropdownData: IKeyValueData[];
    WHDropdownData: IKeyValueData[];
    visible: boolean
    PageSize: number,
    PageIndex: number,
    WarehouseID: number
    WHCode: string
    ZoneDropdownData: IKeyValueData[],
    LocationZoneID: number,
    LocationZoneCode: string,
    RowData: any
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

