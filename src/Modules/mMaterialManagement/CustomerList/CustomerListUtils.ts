export interface ICustomerList {
  //NoofColumns: any
  //TotalCount:number
}
export interface IKeyValueData {
  key: number,
  value: string
}

export interface IDetailsProps {
  CustomerID: number;
  TenantID: number;
  TenantName: string;
  searchText: string;
  dropdownData: IKeyValueData[];
  sticky_show: boolean,
  sticky_message: string,
  sticky_type: string,
  sticky_title: string,
  spin_loading: boolean,
  textDisable: boolean,
  DeleteConfirmationShow: boolean,
  DeleteMessage: string,
  DeleteMessageTitle: string,
}


export type TenantDropdownEntityObject = {
  AccountID: number
  prefix: string
}

export type ImportCustomerDataEntityObject = {
  DataJson: string,
  UpdatedBy: number,
  LoginUserId: number,
  LoginAccountId: number,
  LoginTanentId: number,
}

export type DeleteCustomerInfoEntityObject = {
  CustomerID: number,
  LoginUserId: number,
  LoginAccountId: number,
  LoginTanentId: number,
}

export type CustomerListEntityObject =
  {
    AccountID: number,
    UserTypeID: number,
    TenantID: number,
    UserID: number,
    SearchText: string,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
  };