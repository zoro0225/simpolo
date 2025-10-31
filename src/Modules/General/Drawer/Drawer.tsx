import { Menu, Tooltip } from "antd";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import React from "react";
import "./../../../Css/navbar.css";
import { Link, NavLink } from "react-router-dom";
import MasterData from "./../../../Assets/Images/MasterData.png";
import Home from "./../../../Assets/Images/home.png";
import orders from "./../../../Assets/Images/orders.png";
import inbound from "./../../../Assets/Images/inbound.png";
import outbound from "./../../../Assets/Images/outbound.png";
import inventory from "./../../../Assets/Images/inventory.png";
import TPL from "./../../../Assets/Images/3PL.png";
import reports from "./../../../Assets/Images/reports.png";
import Adminstration from "./../../../Assets/Images/Adminstration.png";
import Dashboards from "./../../../Assets/Images/Dashboards.png";
import { observer } from "mobx-react";
import { LoginStoreCreation } from "../Login/LoginStore.store";
import { UserInfoEntity } from "../Login/LoginUtils";
import Sider from "antd/lib/layout/Sider";
import { reactLocalStorage } from "reactjs-localstorage";
interface Idata {
  openKeys: any;
}

const { SubMenu } = Menu;

@observer
class Drawer extends React.PureComponent<any, Idata> {
  rootSubmenuKeys = ['77', '74', '2', '3', '5', '7230', '6', '6191', '7264'];
  handleClick = () => {
    LoginStoreCreation.UnAthorizedUserControlStore(false)
  };

  LoadUserInfoEntityObj: any = [];
  UserInfo: UserInfoEntity;
  LoadGenericOperatorReturns: any;
  constructor(props: any) {
    super(props);

    const { jwtToken, LoadGenericOperatorReturns } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.LoadGenericOperatorReturns = LoadGenericOperatorReturns;
    this.state = {
      openKeys: [],
    };
  }

  async componentDidMount() {
    document.title = "FalconWMS - Dashboard";
    var logopath = reactLocalStorage.get('Image')
    let LogoPathEntityObject = {
      "accountID": this.UserInfo?.AccountID?.toString()
    }
    if (logopath === "" || logopath === undefined || logopath === null) {
      LoginStoreCreation.GetLogopath(LogoPathEntityObject)
    }
    else {
      LoginStoreCreation.GetLogopathWithoutServiceCall()
    }
    if (this.LoadGenericOperatorReturns.length === 0) {
      var langugeEntity = {
        tenantID: 0,
        currentUserTypeIDs: this.UserInfo.Roles
      }
      LoginStoreCreation.LoadGenericrDataStoreByLang(langugeEntity)
      LoginStoreCreation.LoadLoginStoreFromLocalStorage()
      setTimeout(() => {
        reactLocalStorage.set('lang', 'en-us')
      }, 2000)
    }

  }
  onOpenChange = (keys: any) => {
    var array = this.state.openKeys;
    const latestOpenKey = keys.find((key: any) => array.indexOf(key) === -1);
    if (this.rootSubmenuKeys.indexOf(latestOpenKey) === -1) {
      keys.splice(1);
      keys.push(latestOpenKey)
      this.setState({ openKeys: keys });
    } else {
      this.setState({ openKeys: latestOpenKey ? [latestOpenKey] : [] });
    }
  };

  public render() {
    const { jwtToken, LoadGenericOperatorReturns, collapsed, LogoURL } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    return (
      <>
        <Sider trigger={null} collapsible collapsed={collapsed}>
          <Menu
            onClick={this.handleClick}
            openKeys={this.state.openKeys}
            onOpenChange={this.onOpenChange}
            className="menu_link"
            mode="inline"
            key="Menu"
            inlineCollapsed={collapsed}
          >
            <div className="logo">
              <NavLink to="/">
                <div className="BIGSCREEN">
                  {LogoURL !== '' ? <img src={"data:image/png;base64," + LogoURL} alt="logo" /> : <></>}

                </div>
                <div className="SMALLSCREEN">
                </div>
              </NavLink>
            </div>
            {LoadGenericOperatorReturns.map(item => {
              if (item.ParentMenuID === null && item.MenuID !== 1 && item.MenuText !== 'dummy') {
                // ;
                let img = "";
                if (item.IconFileName === "MasterData.png") {
                  img = MasterData;
                }
                else if (item.IconFileName === "ORDERS.png") {
                  img = orders;
                }
                else if (item.IconFileName === "inbound.png") {
                  img = inbound;
                }
                else if (item.IconFileName === "outbound.png") {
                  img = outbound;
                }
                else if (item.IconFileName === "inventory.png") {
                  img = inventory;
                }
                else if (item.IconFileName === "3PL.png") {
                  img = TPL;
                }
                else if (item.IconFileName === "reports.png") {
                  img = reports;
                }
                else if (item.IconFileName === "adm.png") {
                  img = Adminstration;
                }
                else if (item.IconFileName === "Dashboards.png") {
                  img = Dashboards;
                }
                else if (item.IconFileName === "home.png") {
                  img = Home;
                }
                return (
                  <>
                    <SubMenu
                      key={item.MenuID}
                      title={
                        <span className={collapsed ? "Icons1" : "Icons"} >
                          <img src={img} alt=".." />
                          <span className={`${collapsed ? "none" : ""} mastermenu`} >
                            {item.MenuText}
                          </span>
                        </span>
                      }
                    >
                      {LoadGenericOperatorReturns.map((subitem) => {
                        if (subitem.ParentMenuID === item.MenuID) {
                          let IsExtended = false;
                          LoadGenericOperatorReturns.map((extendedItem: any) => {
                            if (subitem.MenuID === extendedItem.ParentMenuID) {
                              IsExtended = true;
                              return (<></>)
                            }
                            else {
                              return (<></>)
                            }
                          })
                          if (IsExtended) {
                            return (
                              <SubMenu
                                key={subitem.MenuText}
                                title={subitem.MenuText}
                                className='SubMain'
                              >
                                {LoadGenericOperatorReturns.map((extended_items: any) => {
                                  if (subitem.MenuID === extended_items.ParentMenuID) {
                                    let Link1 = extended_items.React_MenuLink;
                                    // 
                                    return (
                                      <Menu.Item className={`${collapsed ? "none11" : ""} SubSub`}>
                                        <Tooltip placement="right" title={extended_items.MenuText}>
                                          <Link to={`/${Link1}`} key={extended_items.DisplayMenuId} className='SubMain' >
                                            <span>
                                              {extended_items.MenuText}
                                            </span>
                                          </Link>
                                        </Tooltip>
                                      </Menu.Item>
                                    );
                                  }
                                  else {
                                    return (<></>)
                                  }
                                }
                                )}
                              </SubMenu>
                            );
                          } else {
                            let Link2 = subitem.React_MenuLink;
                            return (
                              <Menu.Item key={subitem.DisplayMenuId}>
                                <Link to={`/${Link2}`} key={subitem.MenuText}>
                                  <span key={subitem.MenuText}>{subitem.MenuText}</span>
                                </Link>
                              </Menu.Item>
                            );
                          }
                        }
                        else {
                          return (<></>)
                        }
                      })}
                    </SubMenu>
                  </>
                );
              }
              else {
                return (<></>)
              }
            })}
          </Menu>
        </Sider>
      </>
    );
  }
}

export default Drawer;
