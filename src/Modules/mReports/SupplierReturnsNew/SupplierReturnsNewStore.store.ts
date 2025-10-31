import { action, makeObservable, observable } from "mobx";
import { SupplierReturnsService } from "./SupplierReturnsNewService.service";

export class SupplierReturnsStore extends SupplierReturnsService{
    constructor(){
        super();
        makeObservable(this);
    }
    @observable
    public SupplierReturns: any[]=[];

    @action('Get supplier return  Data in page load')
    async GetSupplierDataStore(SupplierReturnsServiceEntityObj : any) {
        const res: any = await this.getSupplierReturnsService(SupplierReturnsServiceEntityObj);
        var getData = JSON.parse(res.data.result);
         
        if (res.status === 200) {
            this.SupplierReturns = getData;    
            return  this.SupplierReturns !== undefined ? this.SupplierReturns.length : 0 
        }
    }
    @action('Export supplier return  Data in Excel')
    async SupplierDataExcel(SupplierReturnsServiceEntityObj : any) {
        const res: any = await this.getSupplierReturnsService(SupplierReturnsServiceEntityObj);
         var getData = JSON.parse(res.data.result);
         var tempData = [];
         if (getData.length) {
             for (var i = 0; i < getData.length; i++) {
                 tempData.push({
                     "Supplier": getData[i].SupplierName,
                     "Tenant": getData[i].TenantName,
                     "Part Number": getData[i].MCode,
                     "Invoice No.": getData[i].InvoiceNumber,
                     "Return Date": getData[i].ReturnDate,
                     "Return Qty.": getData[i].ReturnQuantity,
                     "UoM": getData[i]["UoM/Qty"]
                 })
             }
         }
         return tempData;
    }
    @action('Clear Store')
    async ClearStore() {
        this.SupplierReturns = [];
    }
    
}

export const SupplierReturnsStoreCreation = new SupplierReturnsStore();