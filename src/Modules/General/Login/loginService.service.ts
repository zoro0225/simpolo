import { SIMPOLO_END_POINT} from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
import { PasswordChangeEntityObject } from './LoginUtils'
import { QueryString } from './CheckAuthorization'
export class LoginService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async SIMPOLOloginService (LoginEntityObject:any) {
        return await this.Service.login(SIMPOLO_END_POINT,'Login/LoginUser',LoginEntityObject)
    }
    async SIMPOLORefreshTokenLoginService (LoginEntityObject:any) {
        return await this.Service.refreshToken(SIMPOLO_END_POINT,'Login/GetNewToken',LoginEntityObject)
    }
    async getLanuagesService (LangEntityObject:any) {
        return await this.Service.post("",'Common/Getlanguages',LangEntityObject)
    }
    async LoadGenericByLangService(langugeEntity:any){
        return await this.Service.post(SIMPOLO_END_POINT,"Login/GetMainMenus_Generic",langugeEntity)
    }
    async ForgetPasswordService(ForgetPasswordEntityObject: any) {
         
        return await this.Service.forget_change_Password("", 'Common/ForgetPassword', ForgetPasswordEntityObject)
    }
    async ChangePasswordService(ChangePasswordEntityObject: any) {
         
        return await this.Service.forget_change_Password("", 'Common/ChangePassword', ChangePasswordEntityObject)
    }
    async ProfileChangePasswordService(PasswordChangeEntityObject: PasswordChangeEntityObject) {
        // return await this.Service.profileupdate('http://192.168.1.167:4891/', 'api/Security/Profileupdation', PasswordChangeEntityObject)
        return await this.Service.profileupdate(SIMPOLO_END_POINT, 'Login/ChangePassword', PasswordChangeEntityObject)
    }
    async CheckAuthorizationService(QueryString: QueryString) {
         
        return await this.Service.post("", 'Common/CheckAuthorization', QueryString)
    }
    async LogInOutService(QueryString: QueryString) {
         
        // return await this.Service.post("", 'Account/InsertLogAudit', QueryString)
    }
    async LogOutService(LogOutEntity: QueryString) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Login/LogOut', LogOutEntity)
    }
    async LogoPathService(LogoPathEntity: any) {
        return await this.Service.post(SIMPOLO_END_POINT, "Login/GetFilePath", LogoPathEntity)
    }
}