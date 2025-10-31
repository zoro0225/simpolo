export interface IPagination {
}
export interface ITenantList {
    dropdownData: any
    TenantID:number
    Tenant:string
    pagination :IPagination[],
    current : number
    pageSize :number
}
