import { match } from "react-router";

export interface ISupplierList {
    //SupplierList : any,
}

interface IKeyValueData {
    key: number,
    value: string
}

export interface IDetailsProps {
    match?: match<ISupplierList>;
    AccountDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    SupplierDropdownData: IKeyValueData[],
    SupplierList: any[],
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    TenantID: number,
    TenantName: string,
    AccountID: number,
    Account: string,
    SupplierID: number,
    SupplierName: string,
    SupplierCode: string,
    AccountID_New: number,
    UserTypeID: number,
    TenantID_New: number,
    SupplierIDArray: any;
    SupplierIDs: string;
    textDisable: boolean;
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,

}
export type SupplierListEntityObject =
    {
        SupplierCode: string,
        TenantName: string,
        SupplierName: string,
        TenantID: number,
        AccountID_New: number,
        UserTypeID: number,
        TenantID_New: number,
        LoginUserId: number,
        LoginAccountId: number,
        LoginTanentId: number,
    };

export type TenantDropdownEntityObject = {
    AccountID: number,
    prefix: string,
}

export type SupplierDropdownEntityObject = {
    prefix: string,
    AccountID: number,
    TenantID: number
}

export type AccountDropdownEntityObject = {
    AccountID: number
}
export type ImportSupplierDataEntityObject = {
    DataJson: string,
    UpdatedBy: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
export type DeleteSupplierEntityObject =
    {
        SupplierID: number,
        UpdatedBy: number,
        LoginUserId: number,
        LoginAccountId: number,
        LoginTanentId: number,
    }