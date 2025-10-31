export interface IKeyValueData {
    key: number,
    value: string
}
export interface IOutboundCreation {
    WHDropdownData:IKeyValueData[],
    TenantDropdownData:IKeyValueData[],
    OBDTypesDropdownData:IKeyValueData[],
    WarehouseID: number,
    WHCode: string,
    TenantID: number,
    TenantName: string,
    DocumentTypeID:number,
    DocumentType:string,
    PriorityTypeID:number,
    selectedRowKeys: any,
    sticky_show: boolean,
    sticky_type:string,
    sticky_title: string,
    sticky_message: string,
    
}