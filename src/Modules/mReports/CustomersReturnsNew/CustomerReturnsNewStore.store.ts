import { action, makeObservable, observable } from "mobx";
import { CustomerReturnsService } from "./CustomerReturnsNewService.service";
import { CustomerReturnsServiceEntityObj } from './CustomersReturnsNewUtils'


export class CustomerReturnsStore extends CustomerReturnsService{
    constructor(){
        super();
        makeObservable(this);
    }
    @observable
    public CustomerReturns: any[]=[];

    @action('Get supplier return  Data in page load')
    async GetCustomerDataStore(CustomerReturnsServiceEntityObj : CustomerReturnsServiceEntityObj) {
        const res: any = await this.getCustomerReturnsService(CustomerReturnsServiceEntityObj);
        var getData = JSON.parse(res.data.entityObject.result);
         
        if (res.status === 200) {
            this.CustomerReturns = getData.Table;
            return  this.CustomerReturns !== undefined ? this.CustomerReturns.length : 0
        }
    }
    @action('Export supplier return  Data in Excel')
    async CustomerDataExcel(CustomerReturnsServiceEntityObj : CustomerReturnsServiceEntityObj) {
        const res: any = await this.getCustomerReturnsService(CustomerReturnsServiceEntityObj);
         var getData = JSON.parse(res.data.entityObject.result);
        if (res.status === 200) {
            return getData ? getData.Table : []   
        }
    }
    @action('Clear Store')
    async ClearStore() {
        this.CustomerReturns = [];
    }
}

export const customerReturnsStoreCreation = new CustomerReturnsStore();