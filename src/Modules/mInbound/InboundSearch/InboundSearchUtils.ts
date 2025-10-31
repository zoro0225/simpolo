export interface IKeyValueData {
    key: number,
    value: string
}
export interface IInboundSearch {
    show: boolean;
    searchText:string,
    WHDropdownData:IKeyValueData[],
    TenantDropdownData:IKeyValueData[],
    IBStatusDropdownData:IKeyValueData[],
    STypeDropdownData:IKeyValueData[],
    InboundStatus:string,
    InboundStatusID:number,
    WarehouseID: number,
    WHCode: string,
    TenantID: number,
    TenantName: string,
    ShipmentTypeID: number,
    ShipmentType: string,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    CTypeID:number,
    StartDate:string,
    EndDate:string,
    PageSize: number,
    PageIndex: number,
    CTypeIDLevel:string,
    OrderTypeID: number,
    OrderType: string,
    OrderTypeDropDown: IKeyValueData[]
}