export interface IKeyValueData {
    key: number,
    value: string
}

export interface IBasicMaterialDetails {
    AccountDropdownData:IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    MaterialGroupDrownData: IKeyValueData[],
    MaterialTypeDrownData: IKeyValueData[],
    StorageConditionDrownData: IKeyValueData[],
    CatagoryDrownData: IKeyValueData[],
    selectedKey: number,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    TenantID: number,
    TenantName: string,
    MTypeDesc: string,
    AccountID: number,
    MaterialGroup: string,
    StorageCondition: string,
    ProductCategory: string,
    Account: string,
    Tenant: number,
    MCode: string,
    MGroupID: number,
    MDescription: string,
    MTypeID: number,
    MultiPackage:number,
    StorageConditionID: number,
    MinShelfLifeinDays: number,
    TotalShelfLifeinDays: number,
    MLength: number,
    MHeight: number,
    MWidth: number,
    MWeight: number,
    CapacityPerBin: number,
    ProductCategoryID: number,
    OEMPartNo: string,
    MCodeAlternative1: string,
    MCodeAlternative2: string,
    ProductCategoryID1: string,
    MDescriptionLong: string,
    MaterialMasterID: number,
    ChechBoxDataValue:any,
    UserID:number,
    DrawType: string,
    SKUExistORNot: number
    Grossweight: number
    Unitofweight: string
    Manufacturernumber:string
    Plant:string
    StorageLocation:string
    Salesorganization:string
    Distributionchannel:string
    Taxcategory:string
    Taxclassification: string
    LocationZoneID: Number
    ZoneDropdownData: any
    LocationZoneCode: string
    WarehouseID: number
    Labor: string
    Size: string
}

