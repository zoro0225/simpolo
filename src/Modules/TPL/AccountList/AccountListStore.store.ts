import { action, makeObservable, observable } from "mobx";
import { AccountListService } from './AccountListService.service';
import { AccountData } from './AccountListUtils';

export class AccountListStore extends AccountListService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public AccountList: AccountData[] = [];

    @action('get all account data')
    async getAccountListStore(AccountListEntityObject: any) {
        const res: any = await this.getAccountListService(AccountListEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result)
            getData = getData.length === 0 || getData === undefined || getData === null ? 0 : getData;
            if (getData) {
                this.AccountList = getData
                return res
            }
            else {
                this.AccountList = []
                return []
            }
        }
    }
}


export const AccountListStoreCreation = new AccountListStore();
