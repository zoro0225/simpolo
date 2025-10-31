import { action, makeObservable, observable } from "mobx";
import { EmployeeListService } from './EmployeeListService.service';

export class EmployeeListStore extends EmployeeListService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public EmployeeList:any = [];
 
    @action('get all Employee List data')
    async getEmployeeListStore(EmployeeListEntityObject: any) {
         
        this.EmployeeList = [];
         
        const res: any = await this.getEmployeeListService(EmployeeListEntityObject);
        var EmployeeListData = JSON.parse(res.data.result);
         
        if (res.status === 200) {
            if(EmployeeListData.length) {
                this.EmployeeList = EmployeeListData;
                return EmployeeListData
            }
            else {
                this.EmployeeList = [];
                return 0
            }
            
        }
    }
}

export const EmployeeListStoreCreation = new EmployeeListStore();