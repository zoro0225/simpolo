import { action, makeObservable, observable } from "mobx";
import { ProjectStockTransferService } from './ProjectStockTransferService.service';


export class ProjectStockTransferStore extends ProjectStockTransferService {
    constructor() {
        super();
        makeObservable(this);
    }
    @action('Get search data')
    async GetProjectStockTransferStore(GetPrjctTransferEntityObject: any) {
        const res: any = await this.GetProjectStockService(GetPrjctTransferEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (getData.length) {
            return getData.length ? getData : []
        }
    }
    @action('Get Excel data')
    async GetExcelProjectStockTransferStore(GetExcelPrjctTransferEntityObject: any) {
        const res: any = await this.GetProjectStockService(GetExcelPrjctTransferEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    // "S.NO.": getData[i].ROWID,
                    "Warehouse": getData[i].WHCode,
                    "Tenant": getData[i].TenantName,
                    "Project Ref. No.": getData[i].ProjectRefNo,
                    "SKU": getData[i].MCode,
                    "GRN Done on": getData[i].GRNDate,
                    "Available Qty.": getData[i].QUANTITY
                })
            }
            return tempData
        }
    }
    @action('Transfer PRoject stock')
    async TransferProjectStockStore(TransferProjectStockEntityObject: any) {
        const res: any = await this.TransferProjectStockService(TransferProjectStockEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (getData.length) {
            return getData.length ? getData : []
        }
    }
}

export const ProjectStockTransferStoreCreation = new ProjectStockTransferStore();