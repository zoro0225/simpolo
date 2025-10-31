import { match } from "react-router";

export interface ISupplierRequest {



}
interface IKeyValueData {
    key: number,
    value: string
}

export interface IDetailsProps {
    match?: match<ISupplierRequest>;
    TenantDropdown: IKeyValueData[],
    AccountDropdownData:IKeyValueData[],
    CountriesDropdown: IKeyValueData[],
    SupplierName: string,
    SearchTerm: string,
    SupplierCode: string,
    Address1: string,
    Address2: string,
    CountryMasterID: number,
    CountryName: string,
    Phone1: string,
    Phone2: string,
    Mobile: string,
    Fax: string,
    EmailAddress: string,
    PCP: string,
    PCPTitle: string,
    PCPContactNumber: string,
    PCPEmail: string,
    BankName: string,
    BankAddress: string,
    BankCountryID: string,
    BankCountry: string,
    AccountNo: string,
    SortCodeORBLZCode: string,
    IBANNo: string,
    SwiftCode: string,
    CurrencyID: number,
    Currency: string,
    RequestedBy: number,
    IsApproved: number,
    IsFirstEdit: number,
    LastEditedByID: number,
    ModifiedOn: string,
    SupplierCodeAprEditCount: number,
    CreatedBy: number,
    CreatedOn: string,
    IsActive: boolean,
    IsDeleted: boolean,
    Account: string,
    Isconfigured: number,
    TenantName: string,
    TenantID: number,
    SupplierID: number,
    AccountID: number,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    SAPCreatedOn: string,
    CompanyCode: string,
    Incoterms: string,
    PurchaseGroup: string,
    GSTNumber: string,
    PostalCode: string,
    City: string,
    Region:string
}

export type SaveUpdateSupplierDetailsEntityObject =
    {
        SupplierTypeID: number, ////// need to verify from backend due key constraint
        SupplierName: string,
        Address1: string,
        Address2: string,
        CountryMasterID: number,
        Phone1: string,
        Phone2: string,
        Mobile: string,
        Fax: string,
        EmailAddress: string,
        PCP: string,
        PCPTitle: string,
        PCPContactNumber: string,
        PCPEmail: string,
        BankName: string,
        BankAddress: string,
        BankCountryID: number,
        AccountNo: string,
        SortCodeORBLZCode: number,
        IBANNo: number,
        SwiftCode: number,
        CurrencyID: number, ////// need to verify from backend due key constraint
        SupplierCode: string,
        CreatedBy: number,
        TenantID: number,
        AccountId: number,
        SupplierID: number,
        RequestedBy: number,
        SearchTerm: string,
        IsApproved: number,// this.state.IsApproved,
        IsActive: number,
        IsFirstEdit: number,// this.state.IsFirstEdit,
        LastEditedByID: number,
        SupplierCodeAprEditCount: number,
        LoginUserId: number,
        LoginAccountId: number,
        LoginTanentId: number,
    };
export type CountriesDropdownEntityObject = {
    Prefix: string,
    CountryID: number
}

export type AccountDropdownEntityObject = {
    AccountID: number
}

export type TenantDropdownEntityObject = {
    AccountID: number,
    prefix: string
}