import { action, makeObservable, observable } from "mobx";
import { CustomerListService } from './CustomerListService.service';
import { ICustomerList } from "./CustomerListUtils";

export class CustomerListStore extends CustomerListService {
    // [x: string]: any;
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public CustomerList: ICustomerList[] = [];
    //  @observable
    //  public userIdInfo: any;

    @action('get all Customer data')
    async getCustomerListStore(CustomerListEntityObject: any) {
       this.CustomerList=[];
        const res: any = await this.getCustomerListService(CustomerListEntityObject);
        var CustomerListData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.CustomerList = CustomerListData.Table1;
            return CustomerListData
        }
    }
    @action('get tenant list data')
    async getTenantStore(CustomerListEntityObject: any) {
       this.CustomerList=[];
        const res: any = await this.getCustomerListService(CustomerListEntityObject);
        var CustomerListData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.CustomerList = CustomerListData.Table;
        }
    }
    @action('Export Customer data')
    async getCustomerListExportStore(CustomerListEntityObject: any) {
        const res: any = await this.getCustomerListService(CustomerListEntityObject);
        var getData = JSON.parse(res.data.result);
        getData = getData.Table1
        var tempData=[];
        if (getData.length) {
            for(var i = 0; i < getData.length; i++) {
                tempData.push({
                    "Customer Name": getData[i].CustomerName,
                    "Customer Code": getData[i].CustomerCode ,
                    "Tenant Code":getData[i].TenantCode,
                    "Email": getData[i].EmailAddress ,
                    "Mobile No.":getData[i].Mobile,
                   })
            }
        }
        return tempData;
    }
}

export const CustomerListStoreCreation = new CustomerListStore();