export interface IKeyValueData {
    key: number,
    value: string
}
export interface ICustomerReturns {
    WHDropDown:IKeyValueData[],
    TenantDropDown:IKeyValueData[],
    OBDNoDropDown:IKeyValueData[],
    InvoiceDropDown:IKeyValueData[],
    TenantID:number,
    TenantName:string,
    OBDNumber:string,
    OutboundID:number,
    WarehouseID: number,
    WHCode: string,
    CustomerPOID:number,
    InvoiceNo:string,
    SelecteRowsValues:any,
    ReturnQtyArray:any,
    
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,

    TableData:any
}
