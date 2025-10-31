import React, { Component, MouseEventHandler } from "react";
import "./App.css";
import dark from "./Assets/Images/dark_after.svg";
import light from "./Assets/Images/dark_before.svg";
import Breadcrumbs from "./common/BreadCrumb/BreadCrumb";
import { Dropdown, Menu, Tooltip } from "antd";
import {
  UserOutlined,
  LogoutOutlined,
  BgColorsOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined
} from "@ant-design/icons";
import { LoginStoreCreation } from "./Modules/General/Login/LoginStore.store";
import { Link } from "react-router-dom";
import ChangePassword from "./Modules/General/Login/ChangePassword";
import Login from "./Modules/General/Login/Login";
import ForgetPassword from "./Modules/General/Login/ForgetPassword";
import i18next from "i18next";
import { reactLocalStorage } from "reactjs-localstorage";
import { UserInfoEntity } from "./Modules/General/Login/LoginUtils";
import { observer } from "mobx-react";
import { withTranslation } from 'react-i18next';

interface IState {
  ChangePassword: boolean;
  collapsed: boolean;
  dark: boolean;
  color: any,
  langInput: string,
  LanguagesList: any,
  LanguagesListTemp: any,
  visible: boolean
  remainingTime: any
}
@observer
class AppHeader extends Component<any, IState> {
  LoginEntityObject: any = [];
  LoginData: any;
  ForgetPasswordFlag: boolean;
  UserInfo: UserInfoEntity;
  idleTimer: any;
  handleOk: () => void;
  handleCancel: MouseEventHandler<HTMLElement> | undefined;
  scrollDebounceTimeout: any;
  idleTimeoutDuration: any;
  logoutTimeout: any;
  constructor(props: any) {
    super(props);
    const { ForgetPasswordFlag } = LoginStoreCreation;
    this.ForgetPasswordFlag = ForgetPasswordFlag;
    this.scrollDebounceTimeout = null;
    this.idleTimer = null;
    this.idleTimeoutDuration = 1000 * 60 * 20;
    this.logoutTimeout = null;
    this.handleActivity = this.handleActivity.bind(this);
    this.resetIdleTimer = this.resetIdleTimer.bind(this);
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.state = {
      collapsed: false,
      ChangePassword: false,
      dark: false,
      color: "",
      langInput: "",
      LanguagesList: [],
      LanguagesListTemp: [],
      visible: false,
      remainingTime: this.idleTimeoutDuration
    };
    this.handleOk = () => {
      this.setState({ visible: false, langInput: "", LanguagesList: this.state.LanguagesList, LanguagesListTemp: this.state.LanguagesList });
    }
    this.handleCancel = () => {
      this.setState({ visible: false, langInput: "", LanguagesList: this.state.LanguagesList, LanguagesListTemp: this.state.LanguagesList });

    }
  }
  toggleCollapsed = () => {
    var element: any = document.querySelector(".mastermenu");
    element.classList.toggle("trigger");
    this.setState({ collapsed: !this.state.collapsed });
    LoginStoreCreation.MenuToggleStore(this.state.collapsed);
  };
  toggledarkmode = () => {
    const { DarkMode } = LoginStoreCreation;
    if (DarkMode === true) {
      var value1: any = false;
      localStorage.setItem("dark", value1);
      document.documentElement.setAttribute("dark-theme", "false");
      LoginStoreCreation.DarkModeStore(false);
    } else {
      var value2: any = true;
      localStorage.setItem("dark", value2);
      document.documentElement.setAttribute("dark-theme", "true");
      LoginStoreCreation.DarkModeStore(true);
    }
  };
  logout = async () => {
    var LogInOutEntity = {
      "UserID": this.UserInfo.UserID
    }
    await LoginStoreCreation.LogOutStore(LogInOutEntity);
    window.localStorage.clear();
    window.location.href = "/";
    localStorage.setItem('logout', Date.now().toString());
  };
  colorChange(e: any) {
    var color_ = e.target.value;
    localStorage.setItem("color", color_);
    this.setState({ color: color_ })
    document.documentElement.style.setProperty("--basic", color_);
    document.documentElement.style.setProperty("--li-active", color_);
    document.documentElement.style.setProperty("--theadbg", color_);
    document.documentElement.style.setProperty("--panel_header", color_);
    document.documentElement.style.setProperty("--menu", color_);
    document.documentElement.style.setProperty("--btn-clr", color_);
  }
  componentDidMount = async () => {
    this.handleActivity();
    document.addEventListener('mousemove', this.handleActivity);
    document.addEventListener('keydown', this.handleActivity);
    document.addEventListener('scroll', this.handleScroll);
    document.addEventListener('wheel', this.handleScroll);
    document.addEventListener('resize', this.handleActivity);
    this.idleTimer = setInterval(this.checkIdleStatus, 1000);
    let color_ = localStorage.getItem("color");
    let dark: any = localStorage.getItem("dark");
    this.setState({ color: color_ === null ? "#4251ab" : color_ })
    if (color_ === "") {
      document.documentElement.style.setProperty("--basic", color_);
      document.documentElement.style.setProperty("--li-active", color_);
      document.documentElement.style.setProperty("--theadbg", color_);
      document.documentElement.style.setProperty("--panel_header", color_);
      document.documentElement.style.setProperty("--menu", color_);
      document.documentElement.style.setProperty("--btn-clr", color_);
    } else {
      document.documentElement.style.setProperty("--basic", color_);
      document.documentElement.style.setProperty("--li-active", color_);
      document.documentElement.style.setProperty("--theadbg", color_);
      document.documentElement.style.setProperty("--panel_header", color_);
      document.documentElement.style.setProperty("--menu", color_);
      document.documentElement.style.setProperty("--btn-clr", color_);
    }
    if (dark === true) {
      document.documentElement.setAttribute("dark-theme", dark);
    } else {
      document.documentElement.setAttribute("dark-theme", dark);
    }
    if (this.ForgetPasswordFlag === false) {
      LoginStoreCreation.LoadLoginStoreFromLocalStorage();
    }
    var URL = window.location.pathname;
    if (URL === "/changepassword") {
      this.setState({ ChangePassword: true });
    }
  };

  componentWillUnmount() {
    document.removeEventListener('mousemove', this.handleActivity);
    document.removeEventListener('keydown', this.handleActivity);
    document.removeEventListener('scroll', this.handleScroll);
    document.removeEventListener('wheel', this.handleScroll);
    document.removeEventListener('resize', this.handleActivity);
    clearInterval(this.idleTimer);
    clearTimeout(this.logoutTimeout);
  }
  handleScroll = () => {
    clearTimeout(this.scrollDebounceTimeout);
    this.scrollDebounceTimeout = setTimeout(this.handleActivity, 100);
  }

  ChangeLanguage(lang: any) {
    i18next.changeLanguage(lang)
    setTimeout(() => {
      reactLocalStorage.set('lang', lang)
      window.location.reload();
    }, 1000)

  }
  filterNames = async (e: any) => {
    const search = e.target.value.toLowerCase()
    var Languages1: any = []
    Languages1 = this.state.LanguagesList
    const filterLanguages = Languages1.filter((value: any) => value.language.toLowerCase().includes(search))
    if (!filterLanguages.length) {
      this.setState({ langInput: search, LanguagesListTemp: [] })
    }
    else {
      this.setState({ langInput: search, LanguagesListTemp: filterLanguages })
    }
  }
  showModal() {
    this.setState({
      visible: true
    })
  }

  handleActivity() {
    this.resetIdleTimer();
  }

  resetIdleTimer() {
    clearTimeout(this.logoutTimeout);
    this.logoutTimeout = setTimeout(this.handleIdle, this.idleTimeoutDuration);
    localStorage.setItem('lastActivity', Date.now().toString());
  }

  handleIdle() {
    this.handleLogout()
    clearTimeout(this.logoutTimeout);
  }

  checkIdleStatus = () => {
    const lastActivity = localStorage.getItem('lastActivity');
    if (lastActivity !== null) {
      const lastActivityTimestamp = parseInt(lastActivity, 10) || 0;
      const currentTime = Date.now();
      const idleTime = currentTime - lastActivityTimestamp;
      const remainingTime = Math.max(0, this.idleTimeoutDuration - idleTime);
      this.setState({ remainingTime });
      LoginStoreCreation.IdleTimerStore(remainingTime)
      if (idleTime > this.idleTimeoutDuration) {
        this.handleIdle();
      }
    }
  };

  handleLogout = () => {
    if (localStorage.logout === undefined) {
      this.logout()
    }
  }

  render() {
    const { jwtToken, ForgetPasswordFlag, DarkMode, Languages, SubscriptionAlert, IdleTime } = LoginStoreCreation;
    const minutes = Math.floor(IdleTime / 60000);
    const seconds = Math.floor((IdleTime % 60000) / 1000);
    var FirstName = "";
    var LastName = "";
    if (jwtToken !== "Invalid" && jwtToken !== undefined) {
      const LoginData = jwtToken !== "" ? JSON.parse(jwtToken) : "";
      FirstName = LoginData.FirstName;
      LastName = LoginData.LastName;
    }
    const menu = (
      <Menu>
        <Menu.Item key="1" icon={<UserOutlined />} style={{ color: "white" }}>
          <Link to={`${`/Profile`}/`}>{this.props.t('AppHead.Profile_Settings')}</Link>
        </Menu.Item>
        <Menu.Item
          key="3"
          icon={<BgColorsOutlined style={{ fontSize: "17px" }} />}
        >
          {this.props.t('AppHead.Edit_docs_color')}
        </Menu.Item>
        <Menu.Item
          onClick={() => this.logout()}
          key="2"
          icon={<LogoutOutlined />}
        >
          {this.props.t('AppHead.Logout')}
        </Menu.Item>
        <input
          type="color"
          id="sideNav-bg"
          value={this.state.color}
          onChange={(e) => this.colorChange(e)}
          style={{ width: "100%" }}
        />
        <span className="arrow"></span>
      </Menu>
    );

    if (jwtToken === "" || jwtToken === "Invalid" || jwtToken === undefined || jwtToken === null) {
      if (this.state.ChangePassword === true) {
        return <div>{<ChangePassword />}</div>;
      } else if (ForgetPasswordFlag === false) {
        return <div>{<Login />}</div>;
      } else if (ForgetPasswordFlag === true) {
        return <div>{<ForgetPassword />}</div>;
      }
    } else if (window.location.pathname === "/login") {
      window.location.href = "/";
    } else {
      return (
        <>
          <div className="head">
            <div className="Sub-head">
              {React.createElement(
                this.state.collapsed ? MenuUnfoldOutlined : MenuFoldOutlined,
                {
                  className: "trigger",
                  onClick: this.toggleCollapsed,
                }
              )}
              <Breadcrumbs />
            </div>
            <div style={{ width: '100%' }}>
              {
                SubscriptionAlert === "" || SubscriptionAlert.length === 0 ? <></> :
                  <article>
                    <p className="example-right">{SubscriptionAlert}</p>
                  </article>
              }
            </div>
            <Tooltip placement="bottom" title="Session expires in">
              <div className="Sub-head" style={{ alignItems: "center" }}>
                <div className="timer-container">
                  <div>{minutes}:{seconds}</div>
                </div>
              </div>
            </Tooltip>
            <div className="Sub-head">
              <div className="darkicon">
                <span onClick={this.toggledarkmode} className="trigger1">
                  {DarkMode ? <Tooltip placement="top" title="Light Mode"> <img src={dark} alt="dark" /> </Tooltip>
                    :
                    <Tooltip placement="top" title="Dark Mode"><img src={light} alt="light" /></Tooltip>}
                </span>
              </div>
              <div className="NavBar" style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center' }}>
                <Dropdown.Button
                  overlay={menu}
                  placement="bottom"
                  icon={<UserOutlined />}
                >
                  {FirstName} &nbsp;{LastName}
                </Dropdown.Button>
              </div>
            </div>
          </div>
        </>
      );
    }
  }
}

export default withTranslation()(AppHeader);