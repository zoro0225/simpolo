import { match } from "react-router";

export interface INewWarehouse {
    WarehouseName: any;

}
export interface IKeyValueData {
    key: number,
    value: string
}
export interface IDetailsProps {
    match?: match<INewWarehouse>;
    numbervalue: string,
    AccountDropdownData: IKeyValueData[],
    RackTypeDropdownData: IKeyValueData[],
    WHTypeDropdownData: IKeyValueData[],
    CountryDropdownData: IKeyValueData[],
    CurrencyDropdownData: IKeyValueData[],
    StateDropdownData: IKeyValueData[],
    CityDropdownData: IKeyValueData[],
    ZipDropdownData: IKeyValueData[],
    TimeZoneDropdownData: IKeyValueData[],
    selectedKey: number
    account: string;
    WarehouseID: number,
    WHName: string,
    WHCode: string,
    WarehouseGroupCode: string,
    WarehouseGroupID: number,
    Location: string,
    InOutType: string,
    InOutID: number,
    AddressLine1: string,
    CountryID: string,
    CountryName: string,
    IsActive: boolean,
    isdeleted: number,
    CreatedOn: string,
    createdby: string,
    Account: string,
    updatedby: string,
    UpdatedOn: string,
    RackingType: string,
    RackingTypeID: number,
    WarehouseTypeID: number,
    WarehouseType: string,
    AddressLine11: string,
    AddressLine2: string,
    StateID: number,
    CountryMasterID: number,
    CityID: number,
    CurrencyID: number,
    Pincode: string,
    ZipCodeID: number,
    ZipCode: string,
    Latitude: string,
    Longitude: string,
    country: string,
    state: string,
    StateName: string,
    city: string,
    CityName: string,
    Currency: string,
    PCP_Name: string,
    PCP_Address: string,
    PCP_Email: string,
    PCP_Mobile: string,
    SCP_Address: string,
    SCP_Email: string,
    SCP_Mobile: string,
    SCP_Name: string,
    Lenght: number,
    Width: number,
    Height: number,
    FloorSpace: number,
    AccountID: number,
    UserID: number,
    GEN_MST_PreferenceOption_ID: number;
    preference: string;
    spin_loading: boolean;
    sticky_show: boolean;
    sticky_type: string;
    sticky_title: string;
    sticky_message: string;

}

export type GetDockData = {
    DockID: number;
    DockName: string;
    DockNo: string;
    DockType: string;
    DockTypeID: number;
    WareHouseName: string;
    WarehouseID: number;
}



export interface IDockComponent {
    WarehouseID: number;
    dropdownData: KeyValueData[];
    DockListData: GetDockData[];
    selectedKey: number;
    UserID: number;

    loadingDock: boolean;
    visibleDock: boolean;

    D_DockID: number;
    D_DockName: string;
    D_DockNo: string;
    D_DockType: string;
    D_DockTypeID: number;
    D_WareHouseName: string;
    D_WarehouseID: number;

    sticky_show: boolean;
    sticky_type: string;
    sticky_title: string;
    sticky_message: string;
}
export type KeyValueData = {
    key: number;
    value: string;
}


export interface IProps {
    AccountID: number
    Warehouse: string
    WarehouseID: number
}


export interface IZoneComponent {
    ZoneListData: GetZoneData[],
    selectedKey: number,
    loadingZone: boolean,
    visibleZone: boolean,
    Z_IsActive: number,
    Z_IsDockZone: boolean,
    Z_LocationZoneCode: string,
    Z_LocationZoneID: number,
    Z_WareHouseName: string,
    Z_WarehouseID: number,
    Z_ZoneDesc: string,
    sticky_show: boolean;
    sticky_type: string;
    sticky_title: string;
    sticky_message: string;
    ZoneID: number,
    WarehouseID: number,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    LocationZoneID: number,
    DeleteMessageTitle: string,

}
export type GetZoneData = {
    IsActive: boolean,
    IsDockZone: boolean,
    LocationZoneCode: number,
    LocationZoneID: number,
    WareHouseName: string,
    WarehouseID: number,
    ZoneDesc: string,
    flag1: number,
    flag2: number
}

export type AccountDropdownEntityObjectWithPrefix = {
    AccountID: number,
    prefix: string
}

export type CountriesDropdownEntityObject = {
    Prefix: string,
    CountryID: number
}

export type CurrencyDropdownEntityObject = {
    Prefix: string,
    CountryID: number
}
export type StatesDropdownEntityObject = {
    Prefix: string,
    CountryID: number
}
export type CitiesDropdownEntityObject = {
    StateID: number,
    Prefix: string,
}
export type ZipCodeDropdownEntityObject = {
    CityID: number,
    Prefix: string,
};

export type WarehouseListEntityObject = {
    AccountID: number
    UserID: number
    WarehouseID: number
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
};

export type DockListEntityObject = {
    AccountID: number
    WarehouseID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
};

export type ZoneListEntityObject = {
    AccountID: number
    WarehouseID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
};

export type DeleteZoneinfoEntityObject = {
    ZoneID: number
    WarehouseID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}

export type SaveUpdateDockinfoEntityObject = {
    DockNo: string,
    DockName: string,
    DockTypeID: number,
    WarehouseID: number,
    DockID: number,
    UserID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}

export type SaveUpdateZoneinfoEntityObject = {
    ZoneCode: string,
    ZoneDesc: string,
    ZoneID: number,
    WarehouseID: number,
    UserID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,

}

export type SaveUpdateWarehouseInfoEntityObject = {
    AccountId: number,
    Warehouseid: number,
    UserID: number,
    WHName: string,
    WHCode: string,
    WHGroupcode: number,
    Location: string,
    RackingRType: number,
    WHtype: number,
    WHAddress: string,
    FloorSpace: number,
    CountryId: number,
    stateid: number,
    cityid: number,
    CurrencyId: number,
    PIN: number,
    length: number,
    Width: number,
    height: number,
    Latitude: string,
    Langitude: string,
    IsActive: number,
    IsDeleted: number,
    TimeZoneId: number,
    Measurements: string,
    GeoLocation: string,
    InoutId: number,

    pName: string,
    Pmobile: string,
    pEmail: string,
    PAddress: string,

    sname: string,
    SMobile: string,
    SEmail: string,
    SAddress: string,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}