import { action, makeObservable, observable } from "mobx";
import { CycleCountReportService } from "./CycleCountsReportService.serice";

export class CycleCountReportStore extends CycleCountReportService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public CycleCountsReportList: any = [];
    
    @observable
    public TotalCount : number = 0

    @action('get all Cycle Count Report List data')
    async GetCycleCountReportListStore(CycleCountsReportEntityObject: any) {
        const res: any = await this.GetCycleCountReportListService(CycleCountsReportEntityObject);
        if(res.status === 200) {
            var CycleCountReportListData = JSON.parse(res.data.result);
            if(CycleCountReportListData.length) {
                var TotalCount = CycleCountReportListData[0].TotalRecords;
                this.TotalCount = TotalCount ? TotalCount : 0;
                this.CycleCountsReportList = CycleCountReportListData;
                return CycleCountReportListData;
            }
            else {
                return []
            }
        }
    }
    @action('get all Cycle Count Report List Export')
    async GetCycleCountReportListExportStore(CycleCountsReportEntityObject: any) {
        const res: any = await this.GetCycleCountReportListService(CycleCountsReportEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({
                        "Location": getData[i].Location,
                        "Pallet/Carton": getData[i][`Pallet/Carton`],
                        "SKU": getData[i].SKU,
                        "SKU Description": getData[i][`SKU Description`],
                        "SLoc": getData[i].SLoc,
                        "Label Date": getData[i][`Label Date`],
                        "Exp. Date": getData[i][`Exp. Date`],
                        "MRP": getData[i].MRP,
                        "Batch No.": getData[i][`Batch No.`],
                        "Serial No.": getData[i][`Serial No.`],
                        "Proj. Ref. No.": getData[i][`Proj. Ref. No.`],
                        ...(CycleCountsReportEntityObject.IsBinComplete === "2"
                            ? { "Captured Qty.": getData[i][`Captured Qty.`] }
                            : {"Logical Qty.": getData[i][`Logical Qty.`], "Physical Qty.": getData[i][`Physical Qty.`], "Variance Qty.": getData[i][`Variance Qty.`] }),
                        // "Shortage Qty.": getData[i].ShortageQuantity,
                        // "Excess Qty.": getData[i].ExcessQuantity,
                        "Activity Timestamp": getData[i][`Activity Timestamp`],
                        "User Name": getData[i][`User Name`]
                    })
                }
                return tempData ? tempData : [];
            }
        }
    }
    @action('ClearStore')
    async ClearStore() {
        this.CycleCountsReportList = []
    }
}

export const CycleCountReportStoreCreation = new CycleCountReportStore();