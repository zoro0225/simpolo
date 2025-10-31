import { action, makeObservable, observable } from "mobx";
import { EmployeeRequestFormService } from "./EmployeeRequestFormService.service";

export class EmployeeRequestFormStore extends EmployeeRequestFormService {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public Materialdata: any = [];

    @action('get all tenant data')
    async GetEmployeeRequestStore(GetEmployeeRequestEntityObject: any) {
        const res: any = await this.GetEmployeeRequestForm(GetEmployeeRequestEntityObject);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            this.Materialdata = getData.Table
           return getData;
            
        }
    }
    // @action('get all tenant data')
    // async GetMaterialRequestStore(GetEmployeeRequestEntityObject: any) {
    //     const res: any = await this.GetEmployeeRequestForm(GetEmployeeRequestEntityObject);
    //     var Materialdata = JSON.parse(res.data.result).Table2;
    //     if (res.status === 200) {
    //        return Materialdata;
            
    //     }
    // }
        
    }
   
export const EmployeeRequestFormStoreCreation = new EmployeeRequestFormStore();