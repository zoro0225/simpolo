import React from "react";
import { ILogin } from "./LoginUtils";
import "./../../../Css/Login.css";
import { Input } from "antd";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";
import Logo from "./../../../Assets/Images/Logo_Header_falcon2.svg";
import Carousel1 from "./../../../Assets/Images/img1.jpg";
import Carousel2 from "./../../../Assets/Images/Warehouse.jpg";
import Carousel3 from "./../../../Assets/Images/img4.jpg";
import { observer } from "mobx-react";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { LoginStoreCreation } from "./LoginStore.store";
import ErrorModal from "../../../common/ErrorModal/ErrorModal";
import StickyText from "../../../common/StickyText/StickyText";
import { SpinnerLogin } from "../../../common/Spinner/SpinnerLogin";
import { LoginService } from "./loginService.service";
import DeleteConfirmationComponent from "../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent";

@observer
export default class Login extends React.Component<any, ILogin> {
  LoginEntityObject: any = [];
  LoginEntityObject1: any = [];
  LoginServiceObj: LoginService;
  constructor(props: any) {
    super(props);
    this.LoginServiceObj = new LoginService();
    this.state = {
      username: "",
      password: "",
      sticky_show: false,
      sticky_type: '',
      sticky_title: '',
      sticky_message: '',
      DeleteMessage: "",
      DeleteMessageTitle: '',
      ConcurrentConfirm: false
    };
  }
  public handleChange = (e: any) => {
    const re = /^[A-Za-z0-9][A-Za-z0-9_@./#&+-,*,%,$,!,^,(,)]*$/;
    if (e.target.value === "" || re.test(e.target.value)) {
      this.setState({ ...this.state, [e.target.name]: e.target.value });
    }
  };

  getDatafromChild(val: boolean) {
    this.setState({ sticky_show: val })
  }
  stickyText(show: boolean, type: string, title: string, message: string) {
    this.setState({
      sticky_show: show,
      sticky_type: type,
      sticky_title: title,
      sticky_message: message
    })
    return false;
  }
  handleFormSubmit = async (e: any) => {
    e.preventDefault();
    let EntityObject: any = {
      Email: this.state.username,
      Password: this.state.password
    }
    const res : any = await LoginStoreCreation.getLoginStore(EntityObject);
    if (res === "IsConcurrent") {
      this.setState({
        ConcurrentConfirm: true,
        DeleteMessage: "Would you like to terminate the currently logged-in session ?"
      })
    }
    localStorage.removeItem('logout');
  };
  ForgetPassword() {
    LoginStoreCreation.ForgetPasswordStore(true)
  }
  componentDidMount() {
    document.title = "FalconWMS - Login Page";
    // var securityKey = 'my-secret-key@123';
    var URL = window.location.pathname;
    try {
      if (URL === "/login") {
        window.location.href="/"
      }
    }
    catch {
      window.location.href = "/"
    }
  }
  RemoveConcurrentSession = (ConcurrentConfirm: boolean) => {
    this.setState({ ConcurrentConfirm: false });
    if (ConcurrentConfirm) {
      let EntityObject: any = {
        Email: this.state.username,
        Password: this.state.password,
        IsForceLogin: 1
      }
      LoginStoreCreation.getLoginStore(EntityObject);
      localStorage.removeItem('logout');
    }
  }
  public render() {
    const { jwtToken, errormessage, jwtTokenError } = LoginStoreCreation;
    return (
      <>
        <SpinnerLogin />
        <>
          {
            this.state.sticky_show ?
              <StickyText
                display={this.state.sticky_show}
                sticky_type={this.state.sticky_type}
                sticky_title={this.state.sticky_title}
                sticky_message={this.state.sticky_message}
                sendData={this.getDatafromChild}
                key={this.state.sticky_title}
              />
              :
              <></>
          }
          {
            this.state.ConcurrentConfirm ?
              <DeleteConfirmationComponent
                display={this.state.ConcurrentConfirm}
                DeleteMessageTitle={this.state.DeleteMessageTitle}
                DeleteMessage={this.state.DeleteMessage}
                sendData={this.RemoveConcurrentSession}
              />
              :
              <></>
          }
        </>
        <div className="Main_login">
          {errormessage === true ?
            <ErrorModal /> : ""}
          <div className="coursel">
            <Carousel
              showArrows={false}
              showStatus={false}
              showIndicators={false}
              infiniteLoop={true}
              autoPlay={true}
              showThumbs={false}
              useKeyboardArrows={false}
            >
              <div>
                <img src={Carousel1} height="465px" alt="" />
              </div>
              <div className="imgg">
                <img src={Carousel2} height="465px" alt="" />
              </div>
              <div className="imgg">
                <img src={Carousel3} height="465px" alt="" />
              </div>
            </Carousel>
          </div>
          <div className="Login_body">
            <div className="Image_title">
              <img src={Logo} height="72px" alt="logo" />
            </div>
            <h1>SIGN IN</h1>
            <form onSubmit={this.handleFormSubmit}>
              <div className="Login_Form">
                <div className="divFlex">
                  <Input required
                    placeholder="Email"
                    className="Email"
                    autoComplete="off"
                    name="username"
                    value={this.state.username}
                    onChange={this.handleChange}
                  />
                </div>
                <div className="divFlex">
                  <Input.Password required
                    placeholder="Password"
                    className="Password"
                    autoComplete="off"
                    name="password"
                    value={this.state.password}
                    onChange={this.handleChange}
                    iconRender={(visible: any) =>
                      visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                    }
                  />
                </div>
                <br />
                <div className="sign_in_out_buttons">
                  <button className="Sign_in">SIGN-IN</button>
                </div>
                {
                  jwtToken === 'Invalid' ? <p className="Invalid">{jwtTokenError}</p> : ""
                }
                <div className="remember_forget">
                  <div>
                  </div>
                  <span style={{ cursor: "pointer" }} onClick={() => this.ForgetPassword()}>Forgot Password</span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </>
    );
  }
}