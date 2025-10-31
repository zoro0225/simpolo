import { TokenEntity } from "./Entity/TokenEntity";
import { LoginStoreCreation } from "./LoginStore.store";


export function CallTokenService (TokenEntity:TokenEntity) {
    // 
    var bodyFormData = new FormData();
    bodyFormData.append('username', TokenEntity.username); 
    bodyFormData.append('password', TokenEntity.password); 
    bodyFormData.append('grant_type',TokenEntity.grant_type); 
    bodyFormData.append('scope', TokenEntity.scope);  
    LoginStoreCreation.getLoginStore(bodyFormData);
};
export function CallUserInfo(){
    LoginStoreCreation.LoadLoginStoreFromLocalStorage()
}

export function RefreshCallTokenService (TokenEntity:any) {
    LoginStoreCreation.getRefreshTokenService(TokenEntity);
};
