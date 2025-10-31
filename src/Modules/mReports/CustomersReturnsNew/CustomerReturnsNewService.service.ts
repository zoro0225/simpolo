import { Service } from "../../../common/axiosSetup";
import { CustomerReturnsServiceEntityObj } from './CustomersReturnsNewUtils'
export class CustomerReturnsService{
    Service:Service;
    constructor(){
        this.Service = new Service();
    }
    async getCustomerReturnsService(CustomerReturnsServiceEntityObj:CustomerReturnsServiceEntityObj){
        return await this.Service.post("","Returns/GetCustomerReturns",CustomerReturnsServiceEntityObj)
    }
}