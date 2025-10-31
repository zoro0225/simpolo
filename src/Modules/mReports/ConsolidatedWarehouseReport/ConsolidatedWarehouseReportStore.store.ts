import { makeObservable, action, observable } from "mobx";
import { ConsolidatedWarehouseReportService } from './ConsolidatedWarehouseReportService.service';
import { GetConsolidatedWHReportEntityObject } from './ConsolidatedWarehouseReportUtils';

export class ConsolidatedWarehouseReportStore extends ConsolidatedWarehouseReportService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public ConsolidatedWHReport: any[] = [];

    @action('Get IB Summary Data in page load')
    async GetConsolidatedWHReportStore(GetWarehouseReportEntityObject: GetConsolidatedWHReportEntityObject) {
        const res: any = await this.GetConsolidatedWHReportService(GetWarehouseReportEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.ConsolidatedWHReport = getData.Table;
            return getData ? getData : []
        }
    }
    @action('Get Consolidate WH PDF')
    async GetConsolidatedWHPDFStore(GetWarehouseReportEntityObject: GetConsolidatedWHReportEntityObject) {
        const res: any = await this.GetConsolidatedWHReportService(GetWarehouseReportEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            return getData ? getData : []
        }
    }
    @action('Export IB Summary Data in Excel')
    async ConsolidatedWHReportExcelStore(GetWarehouseReportEntityObject: GetConsolidatedWHReportEntityObject) {
        const res: any = await this.GetConsolidatedWHReportService(GetWarehouseReportEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempdata: any = []
        if (res.status === 200) {
            if (getData.Table.length) {
                for (let i = 0; i < getData.Table.length; i++) {
                    tempdata.push({
                        "SKU": getData.Table[i].MCode,
                        "Description": getData.Table[i].MDescription,
                        "UoM/Qty.": getData.Table[i].UoMQty,
                        "Label Date": getData.Table[i].MfgDate?.split('T')[0],
                        "Exp. Date.": getData.Table[i].ExpDate?.split('T')[0],
                        "Project Ref. No.": getData.Table[i].ProjectRefNo,
                        "Batch No.": getData.Table[i].BatchNo,
                        "Qty.": getData.Table[i].OnhandQty,
                        "Out Qty.": getData.Table[i].AllocatedQty,
                        "Good Qty.": getData.Table[i].GoodQty,
                        "Damaged Qty.": getData.Table[i].DamagedQty,
                        "Volume (CBM)": getData.Table[i].ItemVolume
                    })
                }
            }
        }
        return tempdata ? tempdata : []
    }
    @action('Clear Store')
    async ClearStore() {
        this.ConsolidatedWHReport = []
    }
}
export const ConsolidatedWHReportStore = new ConsolidatedWarehouseReportStore();