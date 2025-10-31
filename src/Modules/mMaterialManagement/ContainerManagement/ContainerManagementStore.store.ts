import { makeObservable, observable, action } from "mobx";
import { ContainerManagementService } from "./ContainerManagementService.service";
import { GetContainerDataEntityObject,CreateContainerEntityObject } from "./ContainerManagementUtils";
export class ContainerManagement extends ContainerManagementService{
    constructor(){
        super();
        makeObservable(this);
    }
    @observable
    public ContainerManagementData: any =[]
    @action('Get the ContainerManagement in page load')
    async getContainerDataStore(GetContainerDataEntityObject: GetContainerDataEntityObject){
        const res: any = await this.GetContainerDataService(GetContainerDataEntityObject);
        var getData = JSON.parse(res.data.result)
         
        if(res.status ===200){
            this.ContainerManagementData = getData.Table;
            return getData.Table.length;
        }
    }

    @action('Create Container')
    async CreateContainerDataStore(CreateContainerEntityObject: CreateContainerEntityObject){
        const res: any = await this.CreateContainerService(CreateContainerEntityObject);
        //var getData = JSON.parse(res.data.entityObject.result)
         
        if(res.status ===200){
            return res;
        }
    }

    @action('Cleara Store Data')
    async ClearaStore() {
        this.ContainerManagementData=[]
    }
}
export const ContainerManagementDataStore = new ContainerManagement();