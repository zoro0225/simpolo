import { action, makeObservable, observable } from "mobx";
import {CustomerService} from "./CustomerService.service"
import { ICustomer,CustomerEntityObject } from "./CustomerUtils";

export class CustomerStore extends CustomerService {
    // [x: string]: any;
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public CustomerAddress: ICustomer[] = [];
 
    @action('get Customer Header data')
    async getCustomerStore(CustomerEntityObject: CustomerEntityObject) {
        const res: any = await this.getCustomerService(CustomerEntityObject);
        var CustomerData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.CustomerAddress = CustomerData.Table1;
            return CustomerData;
        }
    }
}

export const CustomerStoreCreation = new CustomerStore();