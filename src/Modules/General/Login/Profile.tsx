import "./../../../Css/Login.css";
import { Button, Col, Row, Tooltip } from "antd";
import { EyeInvisibleFilled, EyeFilled, ClearOutlined, CheckCircleFilled, InfoCircleFilled } from "@ant-design/icons";
import { Component } from "react";
import { observer } from "mobx-react";
import StickyText from "../../../common/StickyText/StickyText";
import { Content } from "antd/lib/layout/layout";
import { LoginService } from "./loginService.service";
import { LoginStoreCreation } from "./LoginStore.store";
import { PasswordChangeEntityObject, UserInfoEntity } from './LoginUtils'
import { NavLink } from "react-router-dom";
import { HomeOutlined } from '@ant-design/icons';
import { t } from "i18next";
import { withTranslation } from "react-i18next";
import { NewAccountService } from "../../TPL/NewAccount/NewAccountService.service";

interface IProfile {
    Mobile: string,
    Password: string,
    NewPassword: string,
    ReNewPassword: string
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    score: any
    passwordShown: boolean
    NewpasswordShown: boolean
    RePasswordShow: boolean
}
@observer
class Profile extends Component<any, IProfile> {
    NewAccountobj: NewAccountService;
    PasswordChangeEntityObject: any = []
    LoginServiceObj: LoginService;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props)
        this.LoginServiceObj = new LoginService();
        this.NewAccountobj = new NewAccountService();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            Mobile: "",
            Password: '',
            NewPassword: '',
            ReNewPassword: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            score: "null",
            passwordShown: false,
            NewpasswordShown: false,
            RePasswordShow: false
        }
    }
    handleChange = (e: any) => {
        if (e.target.name === "Mobile") {
            const re = /^[0-9]*$/;
            if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
        }
    }

    resetPassword = async () => {
        if (this.state.Mobile === undefined || this.state.Mobile === null || this.state.Mobile === "") {
            this.stickyText(true, 'warning', 'Warning', "Please enter mobile");
            return false;
        }
        if (this.state.Password === undefined || this.state.Password === null || this.state.Password === "") {
            this.stickyText(true, 'warning', 'Warning', "Please enter password");
            return false;
        }
        if (this.state.NewPassword === undefined || this.state.NewPassword === null || this.state.NewPassword === "") {
            this.stickyText(true, 'warning', 'Warning', "Please enter new password");
            return false;
        }
        if (this.state.ReNewPassword === undefined || this.state.ReNewPassword === null || this.state.ReNewPassword === "") {
            this.stickyText(true, 'warning', 'Warning', "Please enter confirm password");
            return false;
        }
        if (this.state.NewPassword !== this.state.ReNewPassword) {
            this.stickyText(true, 'warning', 'Warning', "Password and confirm password are not same.");
            return false;
        }
        var regularExpretion = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$#!%*?&])[A-Za-z\d@#$!%*?&]{8,}$/;
        if (this.state.NewPassword.length < 8 || this.state.NewPassword.length > 16) {
            this.stickyText(true, 'warning', 'Warning', 'Weak password! password must be between 8 char to 16 char');
            return false;
        }
        if (!this.state.NewPassword.match(regularExpretion)) {
            this.stickyText(true, 'warning', 'Warning', 'Password must contain at least 8 characters, including 1 uppercase, 1 lowercase, 1 number and 1 special character(!@#$%^&*)');
            return false;
        }
        let PasswordChangeEntityObject: PasswordChangeEntityObject = {
            mobile: this.state.Mobile,
            userGUID: this.UserInfo.UserGUID,
            password: this.state.Password,
            newPassword: this.state.NewPassword
        };
        const res: any = await this.LoginServiceObj.ProfileChangePasswordService(PasswordChangeEntityObject);
        if (res.status === 200) {
            var getData = Number(res.data.result);

            if (getData === 1) {
                this.stickyText(true, 'success', 'Success', 'Successfully changed');
                setTimeout(() => {
                    window.localStorage.clear();
                    window.location.href = "/";
                }, 2000);
            }
            else if (getData === 2) {
                this.stickyText(true, 'warning', 'Warning', 'Your Passwords do not match up!');
                return false;
            }
            else if (getData === 3) {
                this.stickyText(true, 'warning', 'Warning', 'Sorry, your current password does not match with the one in the database.Please change your current and try again');
                return false;
            }
            else if (getData === -1) {
                this.stickyText(true, 'error', 'Error', 'Error while updating');
                return false;
            }
        }
    }
    ClearData = () => {
        this.setState({ Mobile: "", Password: "", NewPassword: "", ReNewPassword: "", sticky_show: false, })
    };
    stickyText(show: boolean, type: string, title: string, message: string) {
        this.setState({
            sticky_show: show,
            sticky_type: type,
            sticky_title: title,
            sticky_message: message
        })
        return false;
    }
    getDatafromChild(val: boolean) {
        this.setState({ sticky_show: val })
    }

    handleChangePassword = (event: any) => {
        const { value } = event.target;
        this.setState({ ...this.state, [event.target.name]: value, sticky_show: false });
        const AZ = value.match(/[A-Z]/);
        const az = value.match(/[a-z]/);
        const num = value.match(/[\d]/);
        const SPCH = value.match(/[`~!@#$%^&*()+=|;:'",.<>?-]/);
        const Leng = value.length;
        if (value === "") {
            this.setState({
                score: "null"
            });
        } else {
            //1st
            if (AZ || az || num || SPCH) {
                this.setState({
                    score: 0, sticky_show: false
                });
            }
            //2nd
            if ((AZ && az) || (AZ && num) || (AZ && SPCH)
                || (az && SPCH) || (az && num) || (SPCH && num)) {
                this.setState({
                    score: 1, sticky_show: false
                });
            }
            if ((AZ && az && SPCH) || (AZ && az && num) || (az && num && SPCH) || (AZ && SPCH && num)) {
                this.setState({
                    score: 2, sticky_show: false
                });
            }
            if ((Leng >= 8 && AZ && az && SPCH) ||
                (Leng >= 8 && AZ && az && num) ||
                (Leng >= 8 && AZ && num && SPCH) ||
                (Leng >= 8 && SPCH && az && num) ||
                (num && AZ && az && SPCH)
            ) {
                this.setState({
                    score: 3, sticky_show: false
                });
            }
            if (Leng >= 8 && AZ && az && SPCH && num) {
                this.setState({
                    score: 4, sticky_show: false
                });
            }
        }
    }

    togglePassword = () => {
        setTimeout(() => {
            this.setState({
                passwordShown: !this.state.passwordShown, sticky_show: false
            })
        }, 2000);
        this.setState({
            passwordShown: !this.state.passwordShown, sticky_show: false
        })
    };

    toggleNewPassword = () => {
        setTimeout(() => {
            this.setState({
                NewpasswordShown: !this.state.NewpasswordShown, sticky_show: false
            })
        }, 2000);
        this.setState({
            NewpasswordShown: !this.state.NewpasswordShown, sticky_show: false
        })
    };

    toggleRePassword = () => {
        setTimeout(() => {
            this.setState({
                RePasswordShow: !this.state.RePasswordShow, sticky_show: false
            })
        }, 2000);
        this.setState({
            RePasswordShow: !this.state.RePasswordShow, sticky_show: false
        })
    };

    async componentDidMount() {
        document.title = "FalconWMS - Profile"
        let AccountListEntityObject = {
            AccountID: this.UserInfo.AccountID,
            TenantID: this.UserInfo.TenantID,
            UserID: this.UserInfo.UserID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        };
    }

    render() {
        let colour1 = "red", colour2 = "red", colour3 = "red", colour4 = "red", colour5 = "red";
        if (this.state.NewPassword.match(/[A-Z]/)) {
            colour1 = "green";
        }
        if (this.state.NewPassword.match(/[a-z]/)) {
            colour2 = "green";
        }
        if (this.state.NewPassword.match(/[\d`]/)) {
            colour3 = "green";
        }
        if (this.state.NewPassword.match(/[`~!@#$%&*()+=|;:'",.<>?-]/)) {
            colour4 = "green";
        }
        if (this.state.NewPassword.length >= 8 && this.state.NewPassword.length <= 16) {
            colour5 = "green";
        }
        return (
            <Content>
                <div className="site-layout-background layout_height" >
                    <div className="Main_password">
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
                        </>
                        <div className="Login_body profile_card">
                            <Row gutter={24} id="profile">
                                <Col className="gutter-row button-alignment" span={24}>
                                    <NavLink className="nav-link " exact to='/'>
                                        <Button className="button-alignment"><HomeOutlined />Back To Home</Button>
                                    </NavLink>
                                </Col>
                            </Row>
                            <Row style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                <Col style={{ padding: '3vh 0px 2vh' }}>
                                    <div className="Login_Form">
                                        <h2 style={{ textAlign: 'center' }}>Change Password</h2>
                                        <div className="divFlex">
                                            <input
                                                required
                                                type="text"
                                                autoComplete="off"
                                                name="Mobile"
                                                maxLength={10}
                                                value={this.state.Mobile}
                                                onChange={this.handleChange}
                                            />
                                            <label>Mobile </label>
                                            <span className="required-label"></span>
                                        </div>
                                        <div className="divFlex">
                                            <input type={this.state.passwordShown ? "text" : "password"}
                                                required
                                                name="Password"
                                                onChange={this.handleChange}
                                                value={this.state.Password}
                                                autoComplete="off"
                                            />
                                            <label>Old Password</label>
                                            {this.state.passwordShown ? <EyeFilled onClick={this.togglePassword} className='PasswordEye' /> : <EyeInvisibleFilled onClick={this.togglePassword} className='PasswordEye' />}
                                            <span className="required-label"></span>
                                        </div>
                                        <div className="divFlex">
                                            <input type={this.state.NewpasswordShown ? "text" : "password"}
                                                required
                                                name="NewPassword"
                                                onChange={this.handleChangePassword}
                                                value={this.state.NewPassword}
                                                autoComplete="off"
                                            />
                                            <label>New Password</label>
                                            {this.state.NewpasswordShown ? <EyeFilled onClick={this.toggleNewPassword} className='PasswordEye' /> : <EyeInvisibleFilled onClick={this.toggleNewPassword} className='PasswordEye' />}
                                            <span className="required-label"></span>
                                            <Tooltip placement="top" title={[
                                                <>
                                                    <li><CheckCircleFilled className='PswdTick' style={{ color: colour1 }} /> {t('User_Details.At_least_1_uppercase_letter')} </li>
                                                    <li><CheckCircleFilled className='PswdTick' style={{ color: colour2 }} /> {t('User_Details.At_least_1_lowercase_letter')} </li>
                                                    <li><CheckCircleFilled className='PswdTick' style={{ color: colour3 }} /> {t('User_Details.At_least_1_number')} </li>
                                                    <li><CheckCircleFilled className='PswdTick' style={{ color: colour4 }} /> {t('User_Details.At_least_1_special_character')} </li>
                                                    <li><CheckCircleFilled className='PswdTick' style={{ color: colour5 }} /> {t('User_Details.Min_8_to_Max_16_characters')} </li>
                                                </>
                                            ]}>
                                                <InfoCircleFilled className='InfoIcon' />
                                            </Tooltip>
                                            <span className="password__strength" data-score={this.state.score} />
                                        </div>
                                        <div className="divFlex">

                                            <input type={this.state.RePasswordShow ? "text" : "password"}
                                                required
                                                name="ReNewPassword"
                                                onChange={this.handleChange}
                                                value={this.state.ReNewPassword}
                                                autoComplete="off"
                                            />
                                            <label>Re-Enter Password</label>
                                            {this.state.RePasswordShow ? <EyeFilled onClick={this.toggleRePassword} className='PasswordEye' /> : <EyeInvisibleFilled onClick={this.toggleRePassword} className='PasswordEye' />}
                                            <span className="required-label"></span>
                                        </div>
                                        {this.state.ReNewPassword === "" ? "" :
                                            (this.state.NewPassword === this.state.ReNewPassword ? <p style={{ color: "green", fontWeight: "bold" }}> Passwords matched </p> :
                                                <p style={{ color: "red", fontWeight: "bold" }}> Passwords not matched </p>
                                            )}
                                        <div className="sign_in_out_buttons">
                                            <button className="Sign_in_P" onClick={() => this.ClearData()}>Clear <ClearOutlined /></button>
                                            <button className="Sign_in_P" onClick={() => this.resetPassword()}>Reset Password</button>
                                        </div>
                                    </div>
                                </Col>
                            </Row>

                        </div>
                    </div>
                </div>
            </Content>
        );
    }
}
export default withTranslation()(Profile);
