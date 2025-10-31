export interface CCKeyValueData {
    key: number,
    value: string
}
export interface CCBlockedLocation {
    dropdownData: CCKeyValueData[],
    CycleCountName:string,
    AccountCycleCountName:string,
    Locations:string
    LocationID:number
    Location:string
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string
}