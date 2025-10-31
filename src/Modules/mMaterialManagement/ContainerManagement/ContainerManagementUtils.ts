export interface IMaterialType {
    visible: boolean;
    WHDropdownData: any;
    HTropdownData: any;
    LTropdownData: any;
    WareHouseID: number;
    WHCode: string;
    ContainerTypeID: number;
    ContainerType: string;
    selectedRowKeys: any;
    SelectedRowValues: any;
    PTypeID: number;
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    CreateMessage: string,
    CreateMessageTitle: string,
    CreateConfirmationShow: boolean,
    printdesc: string,
    tenantbarcodetypeid: number
    PalletPrint:any,
    NewOldOption:string,
    PalletTypeValue:number,
    NewOldType: string,
    PrintersDropdownData: any,
    PrinterName: string,
    PrinterIP: string
    PTypeID_Value: string
    SelectPrintType: string
    PrintersPort: number,
    SeriesDropDown : any,
    SeriesTypeID: number, 
    SeriesType: string
}

export type ContainerDataEntityObject = {
    userid: number
    prifix: string
}

export type GetContainerDataEntityObject = {
    accountID: number,
    containerTypeID: number,
    warehouseId: number,
    SeriesTypeID : number

}


export type CreateContainerEntityObject = {
    warehouseId: number
    containerTypeID: number
    userID: number
    accountID: number
}