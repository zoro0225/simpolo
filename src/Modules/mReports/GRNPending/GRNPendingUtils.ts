export interface IKeyValueData {
    key: number,
    value: string
}
export interface IGRNPendingType {
    visible: boolean;
    WHDropdownData: IKeyValueData[],
    PONumbersDropdownData: IKeyValueData[],
    InvoiceNoDropdownData: IKeyValueData[],
    SKUDropdownData: IKeyValueData[]
    UserId: number;
    WHCode: string;
    WarehouseID: number;
    POID: number,
    PONumber: string;
    MTypeID: number;
    MaterialMasterID: number;
    MCode: string;
    SupplierInvoiceID: number,
    InvoiceNumber: string;
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    StoreRefNo: number,
    PageSize: number,
    PageIndex: number,
}

export type InvoiceEntityObject = {
    MTypeID: number,
    TenantID: number,
    prefix: string,
}

export type getGRNPendingListEntityObject = {
    InboundID: number,
    PoHeaderID: number,
    SupplierInvoiceID: string,
    IsExport: number,
    NofRecordsPerPage: number,
    Rownumber: number,
    AccountID: number,
    TenantID: number,
    MaterialMasterID: number,
    MTypeID: number,
    WareHouseId: number
}