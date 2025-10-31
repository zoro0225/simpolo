import { match } from "react-router";

export interface IRevertInbound{
     
}
export interface IKeyValueData {
    key: number,
    value: string
}
export interface IDetailsProps {
    match? : match<IRevertInbound>;
    TenantDropdownData: IKeyValueData[],
    StoreRefDropdownData: IKeyValueData[],
    spin_loading:boolean,
    TenantID:number,
    TenantName:string,
    InboundID:number,
    StoreRefNo:string,
    loading:boolean;
    visible: boolean;
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    GRNIDs:string,
    GRNIDsArray:any
   
}