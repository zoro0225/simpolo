import Axios from "axios";
import { LoginStoreCreation } from "../Modules/General/Login/LoginStore.store";
import { RefreshCallTokenService } from "../Modules/General/Login/TokenService";
import { TokenEntity } from "../../src/Modules/General/Login/Entity/TokenEntity";
export class Service {
    post(BaseUrl: any, url?: string, EntityObject?: any) {
        const { UserInfo, jwtToken } = LoginStoreCreation;
        return new Promise((resolve, reject) =>{
            LoginStoreCreation.SpinLoading(true);
            this.stickyText(false,'');
            try{
                var basicAuth = `Bearer ${UserInfo}`;
                Axios({
                    method: 'post',
                    url: `${BaseUrl}${url}`,
                    headers: {
                        'Authorization':  basicAuth,
                        'x-xss-protection':'1; mode=block',
                        'referrer-policy':'same-origin',
                        'Strict-Transport-Security':'max-age=31536000; includeSubDomains; preload',
                        'X-Frame-Options':'SAMEORIGIN',
                        'Content-Security-Policy':'default-src \'none\'; img-src \'self\'; script-src \'self\'; style-src \'self\'; object-src \'none\'; frame-ancestors \'none\''
                    },
                    data:EntityObject
                }).then(res => {                     
                    LoginStoreCreation.SpinLoading(false)
                    resolve(res);
                }).catch((error) => {                      
                    LoginStoreCreation.SpinLoading(false)
                    if (error.response !== undefined && error.response.status === 401 && error.response.data === "Invalid session.") {
                        window.localStorage.clear();
                        window.location.href = "/";
                        localStorage.setItem('logout', Date.now().toString());
                        return;
                    }
                    else if(error.response !== undefined && ( error.response.status === 401 || error.response.status === 403 )){
                        let TokenEntity:any = {
                            token:UserInfo
                        }
                        RefreshCallTokenService(TokenEntity) 
                    }
                    else {
                        console.log(error?.response?.data);
                        this.stickyText(true, error?.response?.data);
                        reject(error);
                    }
                });
            } catch (error) {
                this.stickyText(true, error);
                reject(error);
            }
        });
    }
    CreateGRNDetailsQADServicepost(BaseUrl: any, url?: string, EntityObject?: any) {
        const {  UserInfo , jwtToken } = LoginStoreCreation;
        return new Promise((resolve, reject) =>{
            LoginStoreCreation.SpinLoading(true);
            this.stickyText(false,'');
            try{
                var basicAuth = `Bearer ${UserInfo}`;
                Axios({
                    method: 'post',
                    url: `${BaseUrl}${url}`,
                    headers: {
                        'Authorization':  basicAuth,
                        'x-xss-protection':'1; mode=block',
                        'referrer-policy':'same-origin',
                        'Strict-Transport-Security':'max-age=31536000; includeSubDomains; preload',
                        'X-Frame-Options':'SAMEORIGIN',
                        'Content-Security-Policy':'default-src \'none\'; img-src \'self\'; script-src \'self\'; style-src \'self\'; object-src \'none\'; frame-ancestors \'none\''
                    },
                    data:EntityObject
                }).then(res => {                     
                    LoginStoreCreation.SpinLoading(false)
                    resolve(res);
                }).catch((error) => {                      
                    LoginStoreCreation.SpinLoading(false)
                    if (error.response !== undefined && error.response.status === 401 && error.response.data === "Invalid session.") {
                        window.localStorage.clear();
                        window.location.href = "/";
                        localStorage.setItem('logout', Date.now().toString());
                        return;
                    }
                    else if (error.response !== undefined && (error.response.status === 401 || error.response.status === 403)) {
                        let TokenEntity: any = {
                            token: UserInfo
                        }
                        RefreshCallTokenService(TokenEntity)
                    }
                    else {
                        console.log(error?.response?.data);
                        this.stickyText(true, error?.response?.data);
                        // resolve(error);
                        reject(error);
                    }
                });
            } catch (error) {
                this.stickyText(true, error);
                reject(error);
            }
        });
    }
    autocomplete(BaseUrl: any, url?: any, EntityObject?: any) {
        const {  UserInfo, jwtToken  } = LoginStoreCreation;
        this.stickyText(false,'');
        return new Promise((resolve, reject) =>{
            try{
                var basicAuth = `Bearer ${UserInfo}`;
                Axios({
                    method: 'post',
                    url: `${BaseUrl}${url}`,
                    headers: {
                        'Authorization': basicAuth,
                        'x-xss-protection':'1; mode=block',
                        'referrer-policy':'same-origin',
                        'Strict-Transport-Security':'max-age=31536000; includeSubDomains; preload',
                        'X-Frame-Options':'SAMEORIGIN',
                        'Content-Security-Policy':'default-src \'none\'; img-src \'self\'; script-src \'self\'; style-src \'self\'; object-src \'none\'; frame-ancestors \'none\''
                    },
                    data:EntityObject
                }).then(res => {
                    resolve(res);
                }).catch((error) => {
                    LoginStoreCreation.SpinLoading(false)
                    if (error.response !== undefined && error.response.status === 401 && error.response.data === "Invalid session.") {
                        window.localStorage.clear();
                        window.location.href = "/";
                        localStorage.setItem('logout', Date.now().toString());
                        return;
                    }
                    else if (error.response !== undefined && (error.response.status === 401 || error.response.status === 403)) {
                        let TokenEntity: any = {
                            token: UserInfo
                        }
                        RefreshCallTokenService(TokenEntity)
                    }
                    else {
                        console.log(error?.response?.data);
                        this.stickyText(true, error?.response?.data);
                        reject(error);
                    }
                });
            } catch (error) {
                this.stickyText(true, error);
                reject(error);
            }
        });
    }
    get(BaseUrl: any, url?: any) {
        return new Promise((resolve, reject) => {
            LoginStoreCreation.SpinLoading(true);
            this.stickyText(false, '');
            try {
                Axios.get(`${BaseUrl}${url}`)
                .then(res => {
                    LoginStoreCreation.SpinLoading(false);
                    resolve(res);
                }).catch((error) => {
                    LoginStoreCreation.SpinLoading(false);
                    console.log(error?.response?.data);
                    this.stickyText(true, error?.response?.data);
                    reject(error);
                });
            } catch (error) {
                this.stickyText(true, error);
                reject(error);
            }
        });
    }
    stickyText(bool:any,statusText:any) {
        LoginStoreCreation.DBError(bool,statusText)
    }
    
    profileupdate(BaseUrl: any, url?: string, EntityObject?: any) {
        const {  UserInfo , spin_loading,jwtToken } = LoginStoreCreation;
        this.stickyText(false,'');
        return new Promise((resolve, reject) =>{
            if(!spin_loading)  LoginStoreCreation.SpinLoading(true);
            try{
                var basicAuth = `Bearer ${UserInfo}`;
                Axios({
                    method: 'post',
                    url: `${BaseUrl}${url}`,
                    headers: {
                        'Authorization':  basicAuth,
                        'x-xss-protection':'1; mode=block',
                        'referrer-policy':'same-origin',
                        'Strict-Transport-Security':'max-age=31536000; includeSubDomains; preload',
                        'X-Frame-Options':'SAMEORIGIN',
                        'Content-Security-Policy':'default-src \'none\'; img-src \'self\'; script-src \'self\'; style-src \'self\'; object-src \'none\'; frame-ancestors \'none\''
                    },
                    data:EntityObject,
                        
                }).then(res => {
                    if(!spin_loading)  LoginStoreCreation.SpinLoading(false)
                    resolve(res);
                }).catch((error) => {
                    if (!spin_loading) LoginStoreCreation.SpinLoading(false)
                    if (error.response !== undefined && error.response.status === 401 && error.response.data === "Invalid session.") {
                        window.localStorage.clear();
                        window.location.href = "/";
                        localStorage.setItem('logout', Date.now().toString());
                        return;
                    }
                    else if( error.response === undefined ? true : (error.response.status === 401 || error.response.status === 403 )){
                        let token = JSON.parse(jwtToken)
                        let TokenEntity:TokenEntity = {
                            username:token.email,
                            password:atob(token.Password),
                            grant_type:"refresh_token",
                            scope:"openid offline_access skubiq",
                            refresh_token: JSON.parse(UserInfo).refresh_token
                        }
                        RefreshCallTokenService(TokenEntity) 
                    }
                    else {
                        console.log(error?.response?.data);
                        this.stickyText(true, error?.response?.data);
                        reject(error);
                    }
                });
            } catch (error) {
                this.stickyText(true, error);
                reject(error);
            }
        });
    }
    login(BaseUrl: string, url: string, EntityObject?: any) {
        const { spin_loading} = LoginStoreCreation;
        if(!spin_loading)  LoginStoreCreation.SpinLoading(true)
        return new Promise((resolve, reject) => {
            try {   
                Axios({
                    method: 'post',
                    url: `${BaseUrl}${url}`,
                    headers: {
                        'x-xss-protection': '1; mode=block',
                        'referrer-policy': 'same-origin',
                        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
                        'X-Frame-Options': 'SAMEORIGIN',
                        'Content-Security-Policy': 'default-src \'none\'; img-src \'self\'; script-src \'self\'; style-src \'self\'; object-src \'none\'; frame-ancestors \'none\''
                    },
                    data: EntityObject
                }).then(res => {                
                    if(!spin_loading)  LoginStoreCreation.SpinLoading(false)
                    resolve(res);
                }).catch((error) => {    
                    LoginStoreCreation.Invalid(error.response === undefined ? "Please Contact FalconWMS Team" : error.response.data ? error.response.data.error_description : "Invalid")                 
                    if(!spin_loading)  LoginStoreCreation.SpinLoading(false)
                    resolve("error");
                });
            } catch (error) {
                resolve("error");
            }
        });
    }
    refreshToken(BaseUrl: string, url: string, EntityObject?: any) {
        const { spin_loading, UserInfo } = LoginStoreCreation;
        if(!spin_loading)  LoginStoreCreation.SpinLoading(true)
        return new Promise((resolve, reject) => {
            try {   
                var basicAuth = `Bearer ${UserInfo}`;
                Axios({
                    method: 'post',
                    url: `${BaseUrl}${url}`,
                    headers: {
                        'Authorization': basicAuth,
                        'x-xss-protection': '1; mode=block',
                        'referrer-policy': 'same-origin',
                        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
                        'X-Frame-Options': 'SAMEORIGIN',
                        'Content-Security-Policy': 'default-src \'none\'; img-src \'self\'; script-src \'self\'; style-src \'self\'; object-src \'none\'; frame-ancestors \'none\''
                    },
                    data: {}
                }).then(res => {                
                    if(!spin_loading)  LoginStoreCreation.SpinLoading(false)
                    resolve(res);
                }).catch((error) => {    
                    LoginStoreCreation.Invalid(error.response === undefined ? "Please Contact FalconWMS Team" : error.response.data ? error.response.data.error_description : "Invalid")                 
                    if(!spin_loading)  LoginStoreCreation.SpinLoading(false)
                    resolve("error");
                });
            } catch (error) {
                resolve("error");
            }
        });
    }
    forget_change_Password(BaseUrl: any, url?: string, EntityObject?: any) {
        const { spin_loading} = LoginStoreCreation;
        if(!spin_loading)  LoginStoreCreation.SpinLoading(true)
        return new Promise((resolve, reject) => {
             
            try {
                Axios({
                    method: 'post',
                    url: `${BaseUrl}${url}`,
                    data:
                    {
                        "auth": {
                            "loggedInUserID": "string",
                            "transactionUserID": "string",
                            "authToken": "string"
                        },
                        EntityObject,
                        "messages": [
                            {
                                "merlinWMSMessage": "string",
                                "merlinWMSExceptionCode": "string",
                                "uniqueErrorCode": "string",
                                "userMessage": true
                            }
                        ],
                        "isError": true
                    }
                }).then(res => {
                      
                     if(!spin_loading)  LoginStoreCreation.SpinLoading(false)
                    resolve(res);
                }).catch((error) => {
                                     
                    if(!spin_loading)  LoginStoreCreation.SpinLoading(false)
                    resolve("error");
                });
            } catch (error) {
                reject(error);
            }
        });
    }
}