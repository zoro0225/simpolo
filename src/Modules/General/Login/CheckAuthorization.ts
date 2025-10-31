
import { LoginStoreCreation } from "./LoginStore.store";
import { UserInfoEntity } from './LoginUtils';
export type QueryString = {
    Imode:string,
    AccountId:number,
    UserId:number,
    QId1:string,
    QId2:string,
    QId3:string,
    QId4:string
}

export async function CheckAuthorization (url:string)  {
     
    const { jwtToken } = LoginStoreCreation;
    const UserInfo : UserInfoEntity  = JSON.parse(jwtToken);
    var UrlArray = url.split('/');
    if(UrlArray.length) {
        let QueryString: QueryString = {
            Imode:UrlArray[1],
            AccountId:UserInfo.AccountID,
            UserId:UserInfo.UserID,
            QId1:UrlArray[2],
            QId2:"",
            QId3:"",
            QId4:""
        }
        const res : any =  await LoginStoreCreation.CheckAuthorizationStore(QueryString);
         
        var access = JSON.parse(res.data.entityObject.result);
        var N = access ? access.Table[0].N : 0
        if(N === 1) {
            if(UrlArray[1] === 'AccountDetails') {
                const url = `/${UrlArray[0]}/AccountList`
                return [N, url]
            }
        }
        else {
            return [2, '']
        }
    }
};