import { match } from "react-router";

export interface ICustomer {

}
export interface IAddress {

}
export interface IKeyValueData {
  key: number,
  value: string
}
export interface IDetailsProps {
  match?: match<ICustomer>;
  AccountDropdownData: IKeyValueData[],
  TenantDropdownData: IKeyValueData[],
  AddressTypeDropdownData: IKeyValueData[],
  CountryDropdownData: IKeyValueData[],
  StateDropdownData: IKeyValueData[],
  CityDropdownData: IKeyValueData[],
  ZipDropdownData: IKeyValueData[],
  address: IAddress[],
  selectedKey: number;
  spin_loading: boolean;
  loading: boolean;
  visible: boolean;
  sticky_show: boolean,
  sticky_message: string,
  sticky_type: string,
  sticky_title: string,
  AddressID: number;
  AddressType: string;
  AddressTypeID: number;
  AddressLine1: string;
  AddressLine2: string;
  CityMasterID: number;
  CityCode: string;
  CityName: string;
  CityID: number;
  City: string;
  CustomerID: number;
  CustomerName: string;
  CustomerCode: string;
  CountryMasterID: number;
  CountryName: string;
  CountryCode: string;
  DeliveryPoint: string;
  GEN_MST_AddressType_ID: number;
  GEN_MST_Address_ID: number;
  GEN_MST_ZipCode_ID: number;
  Latitude: number;
  Longitude: number;
  StateCode: string;
  StateName: string;
  State: string;
  StateMasterID: number;
  TenantID: number,
  TenantName: string;
  TenantCode: string;
  EmailAddress: string;
  BankAddress: string;
  BankName: string;
  Mobile: string;
  Account: string;
  AccountID: number;
  ZipCode: string;
  ZipCodeID: number;
  IsActive: number;
  CreatedBy: number;
  LanguageType: string;
  DeleteConfirmationShow: boolean,
  DeleteMessage: string,
  DeleteMessageTitle: string,
  District: string,
  Region: string,
  CustomerTypeCode: string,
  CustomerGroupCode: string,
}

export type AccountDropdownOnlyPrefixEntityObject = {
  Prefix: string,
};
export type AccountDropdownWithoutPrefixEntityObject = {
  AccountID: number,
}
export type TenantDropdownEntityObject = {
  AccountID: number,
  prefix: string,
};

export type AddressTypeDropdownEntityObject = {
  CustomerID: number
};

export type CustomerEntityObject = {
  CustomerID: number,
  LoginUserId: number,
  LoginAccountId: number,
  LoginTanentId: number,
}

export type CountriesDropdownEntityObject = {
  Prefix: string,
  CountryID: number,
}

export type StatesDropdownEntityObject = {
  CountryID: number,
  Prefix: string,
};

export type CitiesDropdownEntityObject = {
  StateID: number,
  Prefix: string
};

export type ZipCodeDropdownEntityObject = {
  CityID: number,
  Prefix: string
};

export type DeleteCustomerInputmodelEntityObject = {
  AddressID: number,
  CreatedBy: number,
  LoginUserId: number,
  LoginAccountId: number,
  LoginTanentId: number,
};


export type SaveCustomerInputModelEntityObject = {
  AddressID: number,
  AddressTypeID: number,
  AddressLine1: string,
  AddressLine2: string,
  CityID: number,
  StateID: number,
  CountryID: number,
  DeliveryPoint: string,
  ZipCodeID: number,
  IsActive: number,
  IsDelete: number,
  CreatedBy: number,
  LanguageType: string,
  Latitude: number,
  Longitude: number,
  EntityID: number,
  LoginUserId: number,
  LoginAccountId: number,
  LoginTanentId: number,
};

