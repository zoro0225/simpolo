import React from 'react'
import { Table, Row, Col, Button, Tooltip, Select, Checkbox } from 'antd';
import { RollbackOutlined } from '@ant-design/icons';
import { SearchOutlined, PlusOutlined, SaveOutlined, EditOutlined, InfoCircleFilled, CheckCircleFilled, EyeInvisibleFilled, EyeFilled } from '@ant-design/icons';
import { observer } from 'mobx-react';
import { NewAccountStoreCreation } from './NewAccountStore.store';
import { IUserDetails } from './NewAccountUtils';
import { Service } from '../../../common/axiosSetup';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { NewAccountService } from './NewAccountService.service';
import { IKeyValueData } from '../NewWarehouse/NewWarehouseUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import Multiselect from "multiselect-react-dropdown";
import {
    AccountDropdownEntityObject,
    WHByTypeEntityObject
} from './NewAccountUtils';
import { UserInfoEntity } from './../../General/Login/LoginUtils'
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Option } = Select;


@observer
export class Userdetails extends React.Component<any, IUserDetails> {
    Service: Service;
    DropdownServiceobj: DropdownService;
    NewAccountServiceObj: NewAccountService;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    User_Details_Columns: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.DropdownServiceobj = new DropdownService();
        this.NewAccountServiceObj = new NewAccountService();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            searchText: '',
            UserDropdownData: [],
            UserTypeDropdownData: [],
            AccountDropdownData: [],
            TenantDropdownData: [],
            userRolesDropdown: [],
            WHdropdown: [],
            show: true,
            AccountID: 0,
            Account: "",
            AccountCode: '',
            ZohoAccountId: '',
            CompanyLegalName: '',
            LogoPath: '',
            SSOAccountId: '',
            CreatedBy: 0,
            SubscriptionID: '',
            IsActive: 1,
            AlternateEmail1: '',
            AlternateEmail2: '',
            Email: '',
            EmployeeCode: '',
            FirstName: '',
            FullName: '',
            LastName: '',
            MiddleName: '',
            Mobile: '',
            Password: '',
            SSOUserID: 0,
            Sex: '',
            TenantCode: '',
            TenantID: 0,
            TenantName: '',
            UserGUID: '',
            UserID: 0,
            UserRoleIDs: '',
            UserRoles: '',
            UserType: '',
            UserTypeID: 0,
            WHCode: '',
            WHName: '',
            WarehouseIDs: '',
            WorkCenterIDs: '',
            UserIDsA: [],
            UserWHA: [],
            UserRolesDefault: [],
            UserIDs: '',
            Gender: 0,
            TenantDisabled: true,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            score: "null",
            passwordShown: false
        }
        this.User_Details_Columns = [
            { key: "1", title: `${this.props.t('User_Details.Please_Select_User_Type')}`, dataIndex: 'UserType' },
            { key: "2", title: `${this.props.t('User_Details.Account')}`, dataIndex: 'Account' },
            { key: "3", title: `${this.props.t('User_Details.Tenant')}`, dataIndex: 'TenantName' },
            { key: "4", title: `${this.props.t('User_Details.Full_Name')}`, dataIndex: 'FullName' },
            { key: "5", title: `${this.props.t('User_Details.Emp_Code')}`, dataIndex: 'EmployeeCode' },
            { key: "6", title: `${this.props.t('User_Details.User_Roles')}`, dataIndex: 'UserRoles' },
            { key: "7", title: `${this.props.t('User_Details.Warehouse')}`, dataIndex: 'WHName' },
            { key: "8", title: `${this.props.t('User_Details.Active')}`, dataIndex: 'IsActive' },
            {
                key: "10",
                title: `${this.props.t('User_Details.Edit')}`,
                dataIndex: '',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <span onClick={(event) => this.EditUserList(record)}><Tooltip placement="left" title={this.props.t('User_Details.Edit')}>
                        <EditOutlined />
                    </Tooltip>
                    </span>
            },
        ]
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            UserDropdownData: [],
            UserTypeDropdownData: [],
            AccountDropdownData: [],
            TenantDropdownData: []
        })
    }
    ///////////////
    GetUserTypesAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ UserTypeID: 0, UserType: '', WarehouseIDs: '', UserRoleIDs: '', UserIDsA: [], UserWHA: [] });
        }
        this.ClearDropdownData()
        let UserTypesEntityObject = {

        };
        const res: any = await this.CommonAutoCompleteServicesObj.getUserTypesDropdownService(UserTypesEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            getData = getData.length ? getData : 0;
            var tempData: IKeyValueData[] = [];
            if (getData) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].UserRoleTypeID, value: getData[i].UserRoleType })
                }
                this.setState({ UserTypeDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectUserTypes = (data: IKeyValueData[]) => {
        this.setState({ UserTypeID: data[0].key, UserType: data[0].value, UserIDsA: '', UserWHA: '', WarehouseIDs: '', UserRoleIDs: '', sticky_show: false })
        if (data[0].key === 3) {
            this.setState({ UserIDsA: [], UserWHA: [], TenantDisabled: false, sticky_show: false, WarehouseIDs: '', UserRoleIDs: '' });
            this.ClearDropdownData()
        }
        else {
            this.setState({ TenantDisabled: true, sticky_show: false, WarehouseIDs: '', UserRoleIDs: '' });
            this.ClearDropdownData()
        }
        this.forceUpdate();
        setTimeout(() => {
            this.getRolesByUserTypeData('')
        }, 1000)
    }
    AccountAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({
                AccountID: 0,
                Account: "",
            });
        }
        this.ClearDropdownsdata();
        let AccountDropdownEntityObject: any = {
            prefix: prefix,
        };
        const res: any = await this.CommonAutoCompleteServicesObj.getAccountDropdownService(AccountDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].AccountID, value: getData[i].Account });
            }
        }
        this.setState({ AccountDropdownData: tempData, sticky_show: false, });
    };
    onSelectAccount = (data: IKeyValueData[]) => {
        this.setState({ AccountID: data[0].key, Account: data[0].value });
        this.ClearDropdownsdata();
    };
    ///////////////
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantName: '' });
        }
        this.ClearDropdownData()
        let TenantDropdownEntityObject: any = {
            flag: 0,
            accountID: this.UserInfo.AccountID
        };
        const res: any = await this.CommonAutoCompleteServicesObj.getGetTenantDropdown_AccountService(TenantDropdownEntityObject);
        //const res: any = await this.DropdownServiceobj.getTenantDropdownService(TenantDropdownEntityObject);

        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            getData = getData.length ? getData : 0;
            var tempData: IKeyValueData[] = [];
            if (getData) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
                }
                this.setState({ TenantDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value, sticky_show: false })
        this.ClearDropdownData()
    }
    /////////////////////
    getRolesByUserTypeData = async (prefix: any) => {
        if (prefix === '') {
            this.setState({ UserRoleIDs: '', });
        }
        this.ClearDropdownData()
        let UserRolesByTypeEntityObject: any = {
            UserTypeID: this.state.UserTypeID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getUserRolesService(UserRolesByTypeEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            getData = getData.length ? getData : 0;
            var tempData: IKeyValueData[] = [];
            if (getData) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].UserRoleID, value: getData[i].UserRole })
                }
                this.setState({ userRolesDropdown: tempData, sticky_show: false });
            }
        }
    }
    onSelectRoleByUserTpye = (event: any) => {
        var UserIds = Array.prototype.map.call(event, function (item) { return item.key; }).join(",");
        this.setState({ UserRoleIDs: UserIds, sticky_show: false })
    }
    /////////////////////
    getWHByUserTypeData = async (prefix: any) => {
        if (prefix === '') {
            this.setState({ WarehouseIDs: '' });
        }
        this.ClearDropdownData()
        let WHByTypeEntityObject: WHByTypeEntityObject = {
            AccountID: this.UserInfo.AccountID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getWHByUserService(WHByTypeEntityObject);
        if (res.status === 200) {
            var getData = res.data.result;
            getData = getData ? JSON.parse(getData) : 0;
            var tempData: IKeyValueData[] = [];
            if (getData) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].WarehouseID, value: getData[i].warehouse })
                }
                this.setState({ WHdropdown: tempData, sticky_show: false });
            }
        }
    }
    onSelectWHByUserType = (event: any) => {
        var WHIds = Array.prototype.map.call(event, function (item) { return item.key; }).join(",");
        this.setState({ WarehouseIDs: WHIds, sticky_show: false })
    }
    //////////
    getUser = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ UserID: 0, FullName: "", sticky_show: false });
        }
        this.ClearDropdownData()
        let UserDropdownEntityObject: any = {
            accountID: this.UserInfo.AccountID,
            userIDNew: this.UserInfo.UserID,
            tenantId: 0
        };
        const res: any = await this.CommonAutoCompleteServicesObj.getUserDropdownService(UserDropdownEntityObject);
        if (res.status === 200) {
            var getData = res.data.result;
            getData = getData ? JSON.parse(getData) : 0;
            var tempData: IKeyValueData[] = [];
            if (getData) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].UserID, value: getData[i].FullName })
                }
                this.setState({ UserDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectUser = (data: IKeyValueData[]) => {
        this.setState({ UserID: data[0].key, FullName: data[0].value, sticky_show: false })
    }
    ClearDropdownsdata = () => {
        this.setState({
            AccountDropdownData: [],
            sticky_show: false
        })
    }
    onSelectGender = (value: any) => {
        this.setState({ Gender: value === "1" ? 1 : value === "2" ? 2 : 0, sticky_show: false })
    }

    getDataFromSticky(show: boolean) {
        this.setState({ sticky_show: show })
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
    async showHide_Advanced_Options(id: any) {
        this.setState({
            show: !this.state.show,
            sticky_show: false,
            AccountCode: '',
            ZohoAccountId: '',
            CompanyLegalName: '',
            LogoPath: '',
            SSOAccountId: '',
            CreatedBy: 0,
            SubscriptionID: '',
            IsActive: 1,
            AlternateEmail1: '',
            AlternateEmail2: '',
            Email: '',
            EmployeeCode: '',
            FirstName: '',
            FullName: '',
            LastName: '',
            MiddleName: '',
            Mobile: '',
            Password: '',
            SSOUserID: 0,
            Sex: '',
            TenantCode: '',
            UserGUID: '',
            UserID: 0,
            UserRoleIDs: '',
            UserRoles: '',
            UserRolesDefault: [],
            UserType: '',
            UserTypeID: 0,
            WHCode: '',
            WHName: '',
            WarehouseIDs: '',
            WorkCenterIDs: '',
            UserIDsA: [],
            UserWHA: []
        })
    }
    SaveUpdateUserInfo = async () => {

        if (this.state.UserTypeID === null || this.state.UserTypeID === undefined || this.state.UserTypeID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Please_Select_User_Type')}`);
            return false;
        }
        if (this.state.TenantDisabled === false) {
            if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Please_Select_Tenant')}`);
                return false;
            }
        }
        if (this.state.FirstName === null || this.state.FirstName === undefined || this.state.FirstName === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Please_Enter_First_Name')}`);
            return false;
        }
        //return false;
        if (this.state.EmployeeCode === null || this.state.EmployeeCode === undefined || this.state.EmployeeCode === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Please_Enter_Employee_code')}`);
            return false;
        }
        if (this.state.Email === null || this.state.Email === undefined || this.state.Email === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Please_Enter_Email')}`);
            return false;
        }
        if (this.state.Mobile.length) {
            if (this.state.Mobile.length > 0 && this.state.Mobile.length < 5) {
                this.stickyText(true,'warning', 'Warning',`${this.props.t('User_StickyMsg.Please_Enter_valid_Mobile_Number')}`);
                return false;
            }
        }
        if (this.state.Email !== "") {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!re.test(this.state.Email)) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Please_Enter_Valid_Email')}`);
                return false;
            }
        }
        if (this.state.Password === null || this.state.Password === undefined || this.state.Password === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Please_Enter_Password')}`);
            return false;
        }
        var regularExpretion = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$#!%*?&])[A-Za-z\d@#$!%*?&]{8,}$/;
        if (this.state.Password.length < 8 || this.state.Password.length > 16) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Weak_Password')}`);
            return false;
        }
        if (!this.state.Password.match(regularExpretion)) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Password_contain')}`);
            return false;
        }
        if (this.state.AlternateEmail1 !== "") {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!re.test(this.state.AlternateEmail1)) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Please_enter_valid_alternative_email_1')}`);
                return false;
            }
        }
        if (this.state.AlternateEmail2 !== "") {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!re.test(this.state.AlternateEmail2)) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Please_enter_valid_alternative_email_2')}`);
                return false;
            }
        }
        if (this.state.UserRoleIDs === null || this.state.UserRoleIDs === undefined || this.state.UserRoleIDs === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Please_User_Select_Role')}`);
            return false;
        }
        if (this.state.WarehouseIDs === null || this.state.WarehouseIDs === undefined || this.state.WarehouseIDs === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Please_User_Warehouses')}`);
            return false;
        }
        let SaveUpdateUserInfoEntityObject: any = {
            userID: this.state.UserID,
            tenantID: this.UserInfo.TenantID,
            firstName: this.state.FirstName.trim(),
            lastName: this.state.LastName.trim(),
            middleName: this.state.MiddleName.trim(),
            email: this.state.Email,
            sex: this.state.Gender.toString(),
            alternateEmail1: this.state.AlternateEmail1.trim(),
            alternateEmail2: this.state.AlternateEmail2.trim(),
            password: this.state.Password,
            userRoleIDs: this.state.UserRoleIDs,
            WarehouseIDs: this.state.WarehouseIDs,
            isActive: this.state.IsActive,
            enPassword: "",
            mobile: this.state.Mobile,
            createdBy: this.UserInfo.UserID,
            employeeCode: this.state.EmployeeCode.trim(),
            accountID: this.UserInfo.AccountID,
            userTypeID: this.state.UserTypeID, ////////
            hashPWD: "",
            ssoUserID: 50
        }
        const res: any = await this.NewAccountServiceObj.SaveupdateUserInfoService(SaveUpdateUserInfoEntityObject);
        if (res.status) {
            var getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            if (ID === 1) {
                this.stickyText(true, 'error', 'Error', 'Do not have permission to create/update the data');
            }
            if (ID === 2) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Employee_code_already_exist')}`);
            }
            else if (ID === 3) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.Employee_Email_already_exist')}`);
            }
            else if (ID === 4) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('User_StickyMsg.User_Details_Updated_Successfully')}`);
                setTimeout(() => { this.componentDidMount(); this.showHide_Advanced_Options(0); }, 3000);
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('User_StickyMsg.User_Details_Not_Created')}`);
        }
    }

    async EditUserList(record: any) {
        //console.log(record)

        var IsActive = 0;
        if (record.IsActive === "YES") {
            IsActive = 1;
        }
        var flag = record.UserTypeID === 3 ? false : true;
        this.setState({ ...this.state, ...record, show: !this.state.show, UserIDsA: [], UserWHA: [], IsActive: IsActive, TenantDisabled: flag, sticky_show: false });
        //this.forceUpdate();

        setTimeout(() => {
            this.getRolesByUserTypeData('');
            this.getWHByUserTypeData('');

            let RIDs = record.UserRoleIDs;
            const RmyArray = RIDs !== null && RIDs.length !== 0 ? RIDs.replaceAll(' ', '').split(",") : [];
            let RValues = record.UserRoles;
            const RmyArray1 = RValues !== null && RValues.length !== 0 ? RValues.split(",") : [];
            var UserRolesArray = [];
            for (let i = 0; i < RmyArray.length; i++) {
                UserRolesArray.push({
                    'key': RmyArray[i],
                    'value': RmyArray1[i].trim()
                })
            }
            let WHIDs = record.WarehouseIDs;
            const WHmyArray = WHIDs !== null && WHIDs.length !== 0 ? WHIDs.replaceAll(' ', '').split(",") : [];
            let WHValues = record.WHName;
            const WHmyArray1 = WHValues !== null && WHValues.length !== 0 ? WHValues.split(",") : [];
            var UserWHArray = [];
            for (let i = 0; i < WHmyArray.length; i++) {
                UserWHArray.push({
                    'key': WHmyArray[i],
                    'value': WHmyArray1[i].trim()
                })
            }
            this.setState({ UserIDsA: UserRolesArray, UserRoleIDs: record.UserRoleIDs, WarehouseIDs: record.WarehouseIDs, UserWHA: UserWHArray, sticky_show: false });
            this.forceUpdate();
            //console.log(this.state)
        }, 1000)
    }

    GetDataBySearch = async () => {
        let UserDetailsEntityObject: any = {
            "accountID": this.UserInfo.AccountID,
            "userIDNew": this.UserInfo.UserID,
            "userID": this.state.UserID,
            "tenantId": this.UserInfo.TenantID,
        }
        await NewAccountStoreCreation.getUserDetailsStore(UserDetailsEntityObject);
    }
    onChangeCheckBox = (e: any) => {
        var check = e.target.checked === true ? 1 : 0;
        this.setState({
            ...this.state,
            [e.target.name]: check,
            sticky_show: false,
        });
    };
    async componentDidMount() {
        let UserDetailsEntityObject: any = {
            "accountID": this.UserInfo.AccountID,
            "userIDNew": this.UserInfo.UserID,
            "userID": 0,
            "tenantId": this.UserInfo.TenantID,
        }
        await NewAccountStoreCreation.getUserDetailsStore(UserDetailsEntityObject);
        this.getRolesByUserTypeData('');
        this.getWHByUserTypeData('');
        this.forceUpdate();
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "Mobile") {
            const re = /^[+0-9]*$/;
            if (input === "" || re.test(input)) {
                this.setState({ Mobile: input, sticky_show: false });
            }
        }
        else if (e.target.name === "EMail") {
            const re = /^[A-Za-z0-9-!@#$%*?.]+$/;
            if (input === "" || (re.test(input))) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }

        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }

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
            if ((Leng > "8" && AZ && az && SPCH) ||
                (Leng > "8" && AZ && az && num) ||
                (Leng > "8" && AZ && num && SPCH) ||
                (Leng > "8" && SPCH && az && num) ||
                (num && AZ && az && SPCH)
            ) {
                this.setState({
                    score: 3, sticky_show: false
                });
            }
            if (Leng > "8" && AZ && az && SPCH && num) {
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

    render() {
        const { t } = this.props;
        const { UserDetails, NoOfConcurrentUsers } = NewAccountStoreCreation;
        const NoOfConcurrentUsersCount = NoOfConcurrentUsers ? NoOfConcurrentUsers : 0;
        let UserDetailsLength = UserDetails ? UserDetails.length : 0;
        let colour1 = "red", colour2 = "red", colour3 = "red", colour4 = "red", colour5 = "red";
        if (this.state.Password.match(/[A-Z]/)) {
            colour1 = "green";
        }
        if (this.state.Password.match(/[a-z]/)) {
            colour2 = "green";
        }
        if (this.state.Password.match(/[\d`]/)) {
            colour3 = "green";
        }
        if (this.state.Password.match(/[`~!@#$%&*()+=|;:'",.<>?-]/)) {
            colour4 = "green";
        }
        if (this.state.Password.length > 8 && this.state.Password.length < 16) {
            colour5 = "green";
        }
        return (
            <>
                <>
                    {
                        this.state.sticky_show ?
                            <StickyText
                                display={this.state.sticky_show}
                                sticky_type={this.state.sticky_type}
                                sticky_title={this.state.sticky_title}
                                sticky_message={this.state.sticky_message}
                                sendData={this.getDataFromSticky}
                                key={this.state.sticky_title}
                            />
                            :
                            <></>
                    }
                </>
                {
                    this.state.show ?
                        <>
                            <Row gutter={16}>
                                <Col className="gutter-row button-alignment" span={12}></Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.UserDropdownData}
                                            onValueSelect={this.onSelectUser}
                                            defaultValue={this.state.FullName}
                                            AutocompleteOnChange={this.getUser}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.FullName}
                                            label={t('User_Details.User')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.GetDataBySearch()}>{t('User_Details.Search')} <SearchOutlined /></Button>
                                    <Button key={t('User_Details.Note')} style={{ padding: '5px 10px' }} onClick={() => this.showHide_Advanced_Options(0)}>{t('User_Details.Create_User')}<PlusOutlined /></Button>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24} className='Table_Scroll'>
                                    <Table
                                        rowKey="UniqueID"
                                        className="table-striped-rows"
                                        columns={this.User_Details_Columns}
                                        dataSource={UserDetails}
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 10,
                                            hideOnSinglePage: UserDetails !== undefined ? UserDetails.length <= 25 ? true : false : true
                                        }}
                                    />
                                    {/* <Table rowKey="UniqueID" columns={this.User_Details_Columns} dataSource={UserDetails} onChange={onChange} pagination={{ defaultPageSize: 10, hideOnSinglePage: true }} /> */}
                                </Col>
                            </Row>
                        </>
                        :
                        <>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={18}></Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.showHide_Advanced_Options(0)}><RollbackOutlined />{t('User_Details.Back_To_List')}</Button>
                                </Col>
                            </Row>

                            <fieldset className="field">
                                <legend className="legend_style">
                                    {t('User_Details.User_Creation')}
                                </legend>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.UserTypeDropdownData}
                                                onValueSelect={this.onSelectUserTypes}
                                                defaultValue={this.state.UserType}
                                                AutocompleteOnChange={this.GetUserTypesAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.UserType}
                                                label={t('User_Details.User_Type')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.AccountDropdownData}
                                                onValueSelect={this.onSelectAccount}
                                                defaultValue={this.state.Account}
                                                AutocompleteOnChange={this.AccountAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.Account}
                                                label={t('Warehouse_Creation.Account')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex" >
                                            <Autocomplete
                                                options={this.state.TenantDropdownData}
                                                onValueSelect={this.onSelectTenant}
                                                defaultValue={this.state.TenantName}
                                                AutocompleteOnChange={this.TenantAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                // disabled={this.state.TenantDisabled}
                                                key={this.state.TenantName}
                                                label={t('User_Details.Tenant')}
                                            />
                                            {
                                                this.state.TenantDisabled ?
                                                    ""
                                                    :
                                                    <span className="required-label"></span>
                                            }

                                            <SearchOutlined className="Icon_Align" />

                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="FirstName"
                                                onChange={this.handleChange}
                                                value={this.state.FirstName}
                                                autoComplete="off"
                                            />
                                            <label>{t('User_Details.First_Name')}</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="MiddleName"
                                                onChange={this.handleChange}
                                                value={this.state.MiddleName}
                                                autoComplete="off"
                                            />
                                            <label>{t('User_Details.Middle_Name')} </label>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="LastName"
                                                onChange={this.handleChange}
                                                value={this.state.LastName}
                                                autoComplete="off"
                                            />
                                            <label>{t('User_Details.Last_Name')}</label>
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="EmployeeCode"
                                                onChange={this.handleChange}
                                                value={this.state.EmployeeCode}
                                                autoComplete="off"
                                            />
                                            <label>{t('User_Details.Employee_Code')}</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <Select
                                                showSearch
                                                value={this.state.Gender === 1 ? "Male" : this.state.Gender === 2 ? "Female" : "Select Gender"}
                                                style={{ fontSize: 11 }}
                                                placeholder="Gender"
                                                optionFilterProp="children"
                                                onChange={(value, event) => this.onSelectGender(value)}
                                                getPopupContainer={(trigger: any) => trigger.parentElement}
                                            >
                                                <Option value="0">Select Gender</Option>
                                                <Option value="1">{t('User_Details.Male')}</Option>
                                                <Option value="2">{t('User_Details.Female')}</Option>
                                            </Select>
                                            <label className="required-label-dropdown-label">{t('User_Details.Gender')}</label>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="Mobile"
                                                onChange={this.handleChange}
                                                value={this.state.Mobile}
                                                autoComplete="off"
                                                maxLength={16}
                                            />
                                            <label>{t('User_Details.Mobile')}</label>
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input
                                                type="text" required
                                                name="Email"
                                                onChange={this.handleChange}
                                                value={this.state.Email}
                                                autoComplete="off"
                                                maxLength={40}
                                            />
                                            <label>{t('User_Details.Email')}</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type={this.state.passwordShown ? "text" : "password"}
                                                required
                                                name="Password"
                                                onChange={this.handleChangePassword}
                                                value={this.state.Password}
                                                autoComplete="off"
                                            />
                                            <label>{t('User_Details.Password')}</label>
                                            {this.state.passwordShown ? <EyeFilled onClick={this.togglePassword} className='PasswordEye' /> : <EyeInvisibleFilled onClick={this.togglePassword} className='PasswordEye' />}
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
                                            <span className="required-label"></span>
                                            <span className="password__strength" data-score={this.state.score} />
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="AlternateEmail1"
                                                onChange={this.handleChange}
                                                value={this.state.AlternateEmail1}
                                                autoComplete="off"
                                                maxLength={40}
                                            />
                                            <label>{t('User_Details.Alt_Email1')}</label>
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="AlternateEmail2"
                                                onChange={this.handleChange}
                                                value={this.state.AlternateEmail2}
                                                autoComplete="off"
                                            />
                                            <label>{t('User_Details.Alt_Email2')}</label>
                                        </div>
                                    </Col>
                                    <Col span={8} className="multiSelect">
                                        <Multiselect
                                            showCheckbox
                                            isObject={true}
                                            options={this.state.userRolesDropdown}
                                            displayValue="value"
                                            placeholder={t('User_Details.Please_Select_User_Role')}
                                            closeOnSelect={false}
                                            onSelect={(value, event) => this.onSelectRoleByUserTpye(value)}
                                            onRemove={(value, event) => this.onSelectRoleByUserTpye(value)}
                                            avoidHighlightFirstOption={false}
                                            selectedValues={this.state.UserIDsA}
                                        />
                                        <span className="required-label-multiselect"></span>
                                    </Col>
                                    <Col span={8} className="multiSelect">
                                        <Multiselect
                                            showCheckbox
                                            isObject={true}
                                            options={this.state.WHdropdown}
                                            displayValue="value"
                                            placeholder={t('User_Details.Please_Select_Warehouse')}
                                            closeOnSelect={false}
                                            onSelect={(value, event) => this.onSelectWHByUserType(value)}
                                            onRemove={(value, event) => this.onSelectWHByUserType(value)}
                                            avoidHighlightFirstOption={false}
                                            selectedValues={this.state.UserWHA}
                                        />
                                        <span className="required-label-multiselect"></span>
                                    </Col>
                                </Row>
                                <Row gutter={24}>
                                    <Col className="gutter-row" span={6}>
                                        <Checkbox
                                            name="IsActive"
                                            onChange={this.onChangeCheckBox}
                                            checked={this.state.IsActive === 1 ? true : false}
                                        >
                                            {t('User_Details.Active')}
                                        </Checkbox>
                                    </Col>
                                    <Col className="gutter-row button-alignment" span={18}>
                                        <Button onClick={() => this.SaveUpdateUserInfo()}>{t('User_Details.Save_User')}<SaveOutlined /></Button>
                                    </Col>
                                </Row>
                            </fieldset>
                        </>
                }
            </>
        )
    }
}
export default withTranslation()(Userdetails)