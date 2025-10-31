import { action, makeObservable, observable } from "mobx";
import { LoginStoreCreation } from "../../General/Login/LoginStore.store";
import { NewAccountService } from './NewAccountService.service';
import { INewAccount, GetWarehouseData,GetUserInfoEntity } from './NewAccountUtils';

export class AccountListStore extends NewAccountService{

    constructor () {
        super();
        makeObservable(this);
    }
    @observable
    public SubscriptionDetails: INewAccount[] = [] || undefined || null;

    @observable
    public NumberOfWarehouses:any=0;

    @observable
    public WarehouseDetails: GetWarehouseData[] = [] ;

    @observable
    public UserDetails: GetUserInfoEntity[] = [] ;

    @observable
    public NoOfConcurrentUsers: any ;
    
    @observable
    public jwtToken: string ="";
    

    // @action('get all Account Details')
    // async getNewAccountStoreById(AccountListEntityObject: AccountListEntityObject) {
    //     const res: any = await this.getNewAccountServiceById(AccountListEntityObject);
    //     if (res.status === 200) {
    //         var getData = JSON.parse(res.data.entityObject.result)
    //         getData = getData.length === 0 || getData === undefined || getData === null ? 0 : getData;
    //         if(getData) {
    //             return getData[0]
    //         }
    //         else{
    //             return getData
    //         }
    //     }
    // }

    @action('Save Account Store')
    async SaveAccountStore(SaveupdateAccountDetailsEntityObject: any) {
        const res: any = await this.SaveupdateAccountDetailsService(SaveupdateAccountDetailsEntityObject);
        //await LoginStoreCreation.GetUserData();
        return res
    }
    @action('get all Warehouse data')
    async getWarehouseDetailsStore(WarehouseDetailsEntityObject: any) {
        this.WarehouseDetails=[];
        const res: any = await this.getWarehouseDetailsService(WarehouseDetailsEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            getData = getData.length === 0 || getData === undefined || getData === null ? [] : getData;
            if(getData) {
                this.WarehouseDetails = getData;
                return getData
            }
        }
    }
    @action('get all Users data')
    async getUserDetailsStore(UserDetailsEntityObject: any) {
        this.UserDetails = [];
        const res: any = await this.getUserDetailsService(UserDetailsEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result)
            getData = getData.length === 0 || getData === undefined || getData === null ? [] : getData;
            if(getData.length === 0) {
                this.UserDetails = []
            }
            else if(getData[0].Result !== 0) {
                this.UserDetails = getData;
            }
        }
    }
}

export const NewAccountStoreCreation = new AccountListStore();