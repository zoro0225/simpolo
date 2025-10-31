import {  action, makeObservable, observable } from "mobx";
import { CurrentStockReportService } from './CurrentStockReportService.service';

export class CurrentStockReportStore extends CurrentStockReportService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public CurrentStockReport: any = [];

    @observable
    public CurrentStockReport1: any = [];

    @observable
    public TotalCount: any = [];


   
    @action('get Current Stock Details')
    async getCurrentStockReportStore(CurrentStockReportEntityObject: any) {
        this.CurrentStockReport = [];
        const res: any = await this.getCurrentStockReportService(CurrentStockReportEntityObject);
        var getData = JSON.parse(res.data.result);         
        if (res.status === 200) {
            var Data = getData.Table.length ? getData.Table: [];
            var ColumnData = getData.Table1.length ? getData.Table1: [];
            var Count = getData.Table2.length ? getData.Table2[0].NoOfRecords : 0;
            return [Data , ColumnData, Count]
        }
    }
    @action('get Current Stock Details in excel')
    async getCurrentStockReportExcelStore(CurrentStockReportEntityObject: any) {
        // this.CurrentStockReport = [];
        const res: any = await this.getCurrentStockReportService(CurrentStockReportEntityObject);
        var getData = JSON.parse(res.data.result);     
        var Data = getData.Table.length ? getData.Table: [];
        var ColumnData = Object.keys(Data[0]);
        
        var tempData:any = [];
        if (Data.length) {
             for (let i = 0; i < Data.length; i++) {
                let obj:any = {};
                ColumnData.forEach((ele:any) => {
                    if(ele !== "TenantID" &&  ele !== "MaterialMasterID" && ele !== "RID"){
                        var col  = ele;
                        // obj.push(
                        //     [ele] : Data[i][ele]
                        // )
                        obj[ele] = Data[i][ele]
                    }
                });
                tempData.push(obj)
             }
        }
        return tempData;
    }

    @action('Clear Store')
    async ClearStore() {
        this.CurrentStockReport = [];
        this.CurrentStockReport1 = [];
    }
}

export const CurrentStockReportStoreCreation = new CurrentStockReportStore();

           