import React, { Fragment, Suspense, lazy } from "react";
import "./App.css";
import { Route, Switch } from "react-router";
import Drawer from "./../src/Modules/General/Drawer/Drawer";
import { observer } from "mobx-react";
import { Button, Card, Layout } from "antd";
import { RouterData } from "./common/RouterData.store";
import Login from "./Modules/General/Login/Login";
import ForgetPassword from "./Modules/General/Login/ForgetPassword";
import { LoginStoreCreation } from "./Modules/General/Login/LoginStore.store";
import "./Modules/General/Login/Login";
import "./Modules/General/Dashboard/Dashboard";
import ChangePassword from "./Modules/General/Login/ChangePassword";
import { Link } from "react-router-dom";
import { Spinner } from "./common/Spinner/Spinner";
import ErrorModal from "./common/ErrorModal/ErrorModal";
import favicon from "./Assets/Images/Logo_Header_falcon2.svg";
import favicondark from "./Assets/Images/Logo_Header_falcondark2.svg";
import AppHeader from './AppHead';
import ErrorModalURL from "./common/ErrorModal/ErrorModalURL";
import i18next from "i18next";
import { reactLocalStorage } from "reactjs-localstorage";
import './RtL.css';
import './UnAuthorizedUser.css'
import { Content } from "antd/lib/layout/layout";
import AppFooter from "./AppFooter";

export interface IRouterData {
  id: string;
  path: string;
  fileLocation: string;
  name: string;
  isActive: boolean;
  params?: any;
  breadcrumbPath?: string;
}

interface IState {
  Storage: any;
  username: string;
  password: string;
  flag: boolean;
  ChangePassword: boolean;
  dark: boolean;
  Year: any;
  AuthUser: boolean
  UnAuthorizedUserPath:string
}
const { Header, Footer } = Layout;

@observer
export class ApComponent extends React.Component<any, IState> {
  LoginEntityObject: any = [];
  LoginData: any;
  ForgetPasswordFlag: boolean;
  constructor(props: any) {
    super(props);
    const { ForgetPasswordFlag } = LoginStoreCreation;
    this.ForgetPasswordFlag = ForgetPasswordFlag;
    this.state = {
      username: "",
      password: "",
      Storage: [],
      flag: true,
      ChangePassword: false,
      dark: false,
      Year: new Date().getFullYear(),
      AuthUser: false,
      UnAuthorizedUserPath:"/UnAuthorizedUser"
    };
  }
  componentDidMount = async () => {
    var URL = window.location.pathname;
    var tempURL = URL?.substring(1)
    if (localStorage.logout !== undefined && window.location.pathname!=="/") {
      window.location.href = "/"
    }
    if (tempURL !== "" && !tempURL.includes("Reports/BarCodeQRCode/BarCodeComponent")) {
      var temp = JSON.parse(localStorage["sidebar"]).filter((a: any) => tempURL?.includes(a.React_MenuLink))
      if (temp.length === 0) {
        // setTimeout(() => {
        //   window.localStorage.clear();
        //   window.location.href = "/";
        // }, 500)
        // window.location.href = "/UnAuthorizedUser";
        // this.setState({ AuthUser: true })
        LoginStoreCreation.UnAthorizedUserControlStore(true)
      }
    }
    else{
      this.setState({ AuthUser: false })
    }
    window.addEventListener('storage', this.handleStorageEvent);
    window.addEventListener('popstate', this.handleRouteChange);
    const lang: any = reactLocalStorage.get('lang') === undefined || reactLocalStorage.get('lang') === null || reactLocalStorage.get('lang') === "" ? 'enus' : reactLocalStorage.get('lang');
    if (lang === 'ar') {
      var element = document.getElementById("RtL");
      element?.classList.toggle("rtl");
    }
    i18next.changeLanguage(lang)
    let color_ = localStorage.getItem("color");
    let dark: any = localStorage.getItem("dark");
    if (color_ === "") {
      document.documentElement.style.setProperty("--basic", color_);
      document.documentElement.style.setProperty("--li-active", color_);
    } else {
      document.documentElement.style.setProperty("--basic", color_);
      document.documentElement.style.setProperty("--li-active", color_);
    }
    if (dark === true) {
      document.documentElement.setAttribute("data-theme", dark);
    }
    else {
      document.documentElement.setAttribute("data-theme", dark);
    }
    if (this.ForgetPasswordFlag === false) {
      LoginStoreCreation.LoadLoginStoreFromLocalStorage();
    }
    if (URL === "/changepassword") {
      this.setState({ ChangePassword: true });
    }
  };
  componentWillUnmount() {
    window.removeEventListener('storage', this.handleStorageEvent);
    window.removeEventListener('popstate', this.handleRouteChange);
  }

  handleStorageEvent = (event:any) => {
    if (event.key === 'logout') {
      // Handle the logout action here
      window.location.href = "/";
      window.location.reload(); // Reload the current tab
    }
  };
  handleRouteChange = () => {
    var URL = window.location.pathname;
    var tempURL = URL?.substring(1)
    if (localStorage.logout !== undefined && window.location.pathname !== "/") {
      window.location.href = "/"
    }
    if (tempURL !== "") {
      var temp = JSON.parse(localStorage["sidebar"]).filter((a: any) => tempURL?.includes(a.React_MenuLink))
      if (temp.length === 0) {
        LoginStoreCreation.UnAthorizedUserControlStore(true)
      }
      else {
        LoginStoreCreation.UnAthorizedUserControlStore(false)
      }
    }
  };
  
  render() {
    const { router } = RouterData;
    const { jwtToken, ForgetPasswordFlag, errorURL, UnAuthFlag } = LoginStoreCreation;
    if (jwtToken === "" || jwtToken === "Invalid" || jwtToken === undefined || jwtToken === null) {
      if (this.state.ChangePassword === true) {
        return <div>{<ChangePassword />}</div>;
      } else if (ForgetPasswordFlag === false) {
        return <div>{<Login />}</div>;
      } else if (ForgetPasswordFlag === true) {
        return <div>{<ForgetPassword />}</div>;
      }
    }
    else if (window.location.pathname === "/login") {
      window.location.href = "/";
    }
    else {
      return (
        <>
          <ErrorModal />
          {errorURL === true ? <ErrorModalURL /> : ""}
          <div style={{ display: "flex" }}>
            <div className="Drawer_Style">
              <Drawer />
            </div>
            <Switch>
              <Fragment>
                <Layout className="site-layout">
                  <Header
                    className="site-layout-background profile_btn"
                    style={{ padding: 0 }}
                  >
                    <Suspense fallback={
                      <div className="site-layout-background layout_height">

                      </div>
                    }
                    >
                      <AppHeader />
                    </Suspense>
                  </Header>
                  {
                    UnAuthFlag ?
                      <Suspense fallback={
                        <></>
                      }
                      >
                        <Fragment>
                          <div>
                            <Content>
                              <div className="site-layout-background layout_height">
                                <div className="UnAuth">
                                  <div className="lock"></div>
                                  <div className="message">
                                    <h1>Access to this page is restricted</h1>
                                    <p>Sorry, you do not have access to this functionality.Please contact the  support center to assign a role to this credential.</p>
                                    <Button className="Homepage-button" onClick={() => window.location.href = "/"}>HOME PAGE</Button>
                                  </div>
                                </div>
                              </div>
                            </Content>
                          </div>
                        </Fragment>
                      </Suspense>
                        :
                  <Suspense
                    fallback={
                      <div className="site-layout-background layout_height">
                        loading...
                      </div>
                    }
                  >
                    <Spinner />
                    {router.length &&
                      router.map((item: IRouterData, index: number) => {
                        return (
                          item.isActive && (
                            <Fragment key={index + 1}>
                                <Route
                                  path={
                                    item.params?.length
                                      ? `${item.path}${item.params}`
                                      : item.path
                                  }
                                  component={lazy(
                                    () => import(`${item.fileLocation}`)
                                  )}
                                  exact
                                />
                            </Fragment>
                          )
                        );
                      })}
                        </Suspense>
                  }
                  <Footer
                    className="Footer"
                    style={{ textAlign: "center", padding: "0px" }}
                  >
                    <AppFooter />
                  </Footer>
                </Layout>
              </Fragment>
            </Switch>
          </div>
        </>
      );
    }
  }
}
