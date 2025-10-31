import { action, makeObservable, observable } from "mobx";
import { reactLocalStorage } from "reactjs-localstorage";
import { LoginService } from "./loginService.service";
import { QueryString } from "./CheckAuthorization";
import { LogInOutService } from "./LogAudit";
import { AesEncryption } from "../../../common/EncryptionDecryption/EncDec";

export class LoginStore extends LoginService {
  constructor() {
    super();
    makeObservable(this);
    //
  }

  @observable
  public jwtToken: string = "";

  @observable
  public jwtTokenError: string = "";

  @observable
  public spin_loading: boolean = false;

  @observable
  public errormessage: boolean = false;

  @observable
  public ServerErrorMessage: string = "Please contact support team";

  @observable
  public errorURL: boolean = false;

  @observable
  public LoadGenericOperatorReturns: any[] = [];

  @observable
  public Languages: any[] = [];

  @observable
  public jwtToken1tring = "";

  @observable
  public UserInfo: string = "";

  @observable
  public ForgetPasswordFlag: boolean = false;

  @observable
  public DarkMode: boolean = false;

  @observable
  public collapsed: boolean = false;

  @observable
  public SubscriptionAlert: string = "";

  @observable
  LogoURL: string = "";

  @observable
  UnAuthFlag: boolean = false;

  @observable
  IdleTime: any = 1200000;

  @action("get jwt token from local storage")
  async LoadLoginStoreFromLocalStorage() {
    const LocalStr: string = reactLocalStorage.get("UserInfo")
      ? AesEncryption.decrypt(reactLocalStorage.get("UserInfo"))
      : "";
    this.jwtToken = LocalStr;
    this.UserInfo = reactLocalStorage.get("user");
    var SidebarData: any = reactLocalStorage.get("sidebar");
    this.LoadGenericOperatorReturns = SidebarData
      ? JSON.parse(SidebarData)
      : [];
    this.DarkMode = reactLocalStorage.get("dark")
      ? JSON.parse(reactLocalStorage.get("dark"))
      : false;
    const Languages1: any = reactLocalStorage.get("LangData")
      ? JSON.parse(reactLocalStorage.get("LangData"))
      : [];
    this.Languages = Languages1;
    const SubscriptionAlert: any = reactLocalStorage.get("SubscriptionAlert")
      ? JSON.parse(reactLocalStorage.get("SubscriptionAlert"))
      : [];
    this.SubscriptionAlert = SubscriptionAlert;
  }
  @action("get image logo")
  async GetLogopathWithoutServiceCall() {
    this.LogoURL = reactLocalStorage?.get("Image");
  }
  @action("get Login data")
  getLoginStore = async (LoginEntityObject: any) => {
    let res: any = await this.SIMPOLOloginService(LoginEntityObject);
    if (res.status === 200) {
      if (res.data.result === null) {
        if (res.data.responseCode && res.data.responseCode === "IsConcurrent") {
          return "IsConcurrent";
        } else if (
          res.data.responseCode &&
          res.data.responseCode.includes("Error")
        ) {
          this.jwtToken = "Invalid";
          this.jwtTokenError = res.data.responseCode.replace("Error : ", "");
          return false;
        } else {
          this.jwtToken = "Invalid";
          this.jwtTokenError = "Invalid Username and Password";
          return false;
        }
      } else if (res.data.result === 1) {
        if (res.data.responseCode) {
          return "IsConcurrent";
        }
      }
      var token = res.data.result.jsonToken;
      reactLocalStorage.set("user", token);
      this.UserInfo = token;

      var UserInfo = JSON.parse(res.data.result.userInfo)[0];
      var encryptedText = AesEncryption.encrypt(UserInfo);
      reactLocalStorage.set("UserInfo", JSON.stringify(encryptedText));
      this.jwtToken = JSON.stringify(UserInfo);
      //await this.GetUserData();
      //await this.GetLanguages();
    }
  };
  @action("get Refresh Token Service")
  getRefreshTokenService = async (LoginEntityObject: any) => {
    let res: any = await this.SIMPOLORefreshTokenLoginService(
      LoginEntityObject
    );
    if (res.status === 200) {
      if (res.data.result === null) {
        this.jwtToken = "Invalid";
        this.jwtTokenError = "Invalid Username and Password";
        return false;
      } else {
        var token = res.data.result.jsonToken;
        reactLocalStorage.set("user", token);
        this.UserInfo = token;
      }
    }
  };
  @action("Get Languages")
  async GetLanguages() {
    var langData = [
      { languageCode: "en-us", language: "English - English-US" },
      { languageCode: "hi", language: "हिन्दी - Hindi" },
      { languageCode: "te", language: "తెలుగు - Telugu" },
    ];
    var LangData1 = langData;
    reactLocalStorage.set("LangData", JSON.stringify(LangData1));
    this.Languages = LangData1;
  }
  @action("Get LoadGeneric in page load by lang")
  async LoadGenericrDataStoreByLang(langugeEntity: any) {
    const res: any = await this.LoadGenericByLangService(langugeEntity);
    if (res.status === 200) {
      var Sidebar = JSON.parse(res.data.result).Table;
      reactLocalStorage.set("sidebar", JSON.stringify(Sidebar));
      this.LoadGenericOperatorReturns = Sidebar;
    }
  }
  @action("Get Logo Path")
  async GetLogopath(LogopathEntity: any) {
    const res: any = await this.LogoPathService(LogopathEntity);
    if (res.status === 200) {
      var temp = res.data.result.base64Image;
      reactLocalStorage.set("Image", temp);
      const path: any = reactLocalStorage.get("Image");
      return (this.LogoURL = path);
    }
  }
  @action("Forget Password")
  async ForgetPasswordStore(bool: boolean) {
    if (bool === true) {
      this.ForgetPasswordFlag = true;
    } else {
      this.ForgetPasswordFlag = false;
    }
  }
  @action("UnAthorized User Control")
  async UnAthorizedUserControlStore(bool: boolean) {
    if (bool === true) {
      this.UnAuthFlag = true;
    } else {
      this.UnAuthFlag = false;
    }
  }
  @action("Invalid")
  async Invalid(error: string) {
    this.jwtToken = "Invalid";
    this.jwtTokenError =
      error === undefined ? "Please enter valid credentials" : error;
  }
  @action("Spin Loading")
  async SpinLoading(bool: boolean) {
    if (bool) {
      this.spin_loading = true;
    } else {
      this.spin_loading = false;
    }
  }
  @action("error")
  async DBError(bool: boolean, statusText: any) {
    if (bool) {
      this.errormessage = true;
      this.ServerErrorMessage = statusText;
    } else {
      this.errormessage = false;
      this.ServerErrorMessage = "Please contact support team";
    }
  }
  @action("errorURL")
  async ErrorURL(bool: boolean) {
    if (bool) {
      this.errorURL = true;
    } else {
      this.errorURL = false;
    }
  }

  @action("Check Authorization Store")
  async CheckAuthorizationStore(QueryString: QueryString) {
    //
    return await this.CheckAuthorizationService(QueryString);
  }
  @action("LogInOutService")
  async LogInOutStore(LogInOutEntity: any) {
    return await this.LogInOutService(LogInOutEntity);
  }
  @action("LogOutService")
  async LogOutStore(LogInOutEntity: any) {
    return await this.LogOutService(LogInOutEntity);
  }
  @action("DarkMode")
  async DarkModeStore(DarkMode: boolean) {
    if (DarkMode) {
      this.DarkMode = true;
    } else {
      this.DarkMode = false;
    }
  }
  async IdleTimerStore(Time: any) {
    this.IdleTime = Time;
    return this.IdleTime;
  }

  @action("MenuToggle")
  async MenuToggleStore(collapsed: boolean) {
    if (collapsed) {
      this.collapsed = false;
    } else {
      this.collapsed = true;
    }
  }
}
export const LoginStoreCreation = new LoginStore();

/// localstorage

// user --- store the user access token related data

// UserInfo -- after login if token is vaild get user info

// sidebar -- after login if token is vaild get user info

/// mobx stre

// UserInfo --- store the user access token related data

// jwtToken -- after login if token is vaild store user info

// LoadGenericOperatorReturns -- after login if token is vaild get user info
