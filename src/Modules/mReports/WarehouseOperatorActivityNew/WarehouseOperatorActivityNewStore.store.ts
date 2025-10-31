import { action, makeObservable, observable } from "mobx";
import { WarehouseOperatorServiceReport } from "./WarehouseOperatorActivityNewService.service";
export class WarehouseOperatorReportStore extends WarehouseOperatorServiceReport {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public WarehouseOperatorReturns: any[] = [];

    @action('Get LogAudit Data in page load')
    async GetWarehouseOperatorDataStore(WarehouseOperatorServiceEntityObj: any) {
        const res: any = await this.pickperformanceService(WarehouseOperatorServiceEntityObj);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.WarehouseOperatorReturns = getData.Table;
            return this.WarehouseOperatorReturns;
        }
    }
    @action('Export LogAudit Data in excel')
    async WarehouseOperatorDataExport(WarehouseOperatorServiceEntityObj: any) {
        const res: any = await this.pickperformanceService(WarehouseOperatorServiceEntityObj);
        var getData = JSON.parse(res.data.result).Table;
        // var tempData = [];
         if (getData.length) {
            //  for (var i = 0; i < getData.length; i++) {
            //      tempData.push({
            //          "Operator": getData[i].FirstName,
            //          "Role Assigned": getData[i].UserRole,
            //          "Warehouse": getData[i].WHCode,
            //          "Total Line Items": getData[i].TotalLineItems,
            //          "Total Qty.": getData[i].TotalQuantity,
            //          "Goods Line Items": getData[i].GoodsInLineItems,
            //          "Goods In Qty.": getData[i].GoodsInQuantity,
            //          "Goods Out Line Items": getData[i].GoodsOutLineItems,
            //          "Goods Out Qty.": getData[i].GoodsOutQuantity
            //      })
            //  }
             return getData ? getData : [];
         }
         else {
            return getData.length;
        }
    }
    @action('Clear Store')
    async ClearStore() {
        this.WarehouseOperatorReturns = []
    }
}

export const WarehouseOperatorStoreCreation = new WarehouseOperatorReportStore();