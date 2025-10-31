import { Layout, Collapse, Table, Row, Col, Button, Tooltip, Tag, Card } from 'antd';
import { RollbackOutlined, PlusOutlined, SaveOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Link, NavLink } from 'react-router-dom';
import React from 'react';
import { observer } from 'mobx-react';
import { NewAccountStoreCreation } from './NewAccountStore.store';
import { INewAccount } from './NewAccountUtils';
import Userdetails from './UserDetails';
import { NewAccountService } from './NewAccountService.service';
import { Service } from '../../../common/axiosSetup';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from './../../General/Login/LoginUtils'
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { reactLocalStorage } from 'reactjs-localstorage';
const { Panel } = Collapse;
const { Content } = Layout;

function onChange(pagination: any, filters: any, sorter: any, extra: any) {
    //console.log('params', pagination, filters, sorter, extra);
}

@observer
class NewAccount extends React.Component<any, INewAccount> {
    NewAccountobj: NewAccountService;
    Service: Service;
    Subscription_Details_Columns: any = [];
    Warehouse_Details_Columns: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.NewAccountobj = new NewAccountService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            Account: '',
            AccountCode: '',
            ZohoAccountId: '',
            AccountID: Number(this.props.match.params.id),
            UserTypeID: this.UserInfo.UserTypeID,
            TenantID: this.UserInfo.TenantID,
            UserID: this.UserInfo.UserID,
            CompanyLegalName: '',
            FileName: '',
            filename1: '',
            filename: '',
            IconPath: "",
            SSOAccountId: '',
            AccountSince: '',
            SubscriptionID: '',
            UniqueID: '',
            CreatedBy: this.UserInfo.UserID,
            IsActive: '',
            spin_loading: false,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            file: [],
            fileone: [],
            base64URL: "",
            baseURL: "",
            StatebaseURL: "",
            bitecode: '',
            bitecode1: '',
            LogoPath: "",
            iconePath: "",
            filepath: "",
            filepath1: '',
            Filename1: '',
            DeleteConfirmationShow: false,
            WarehouseID: 0,
            DeleteMessage: "",
            DeleteMessageTitle: '',
            FileType: '',
            Image:''
        }
        this.Subscription_Details_Columns = [
            { title: `${this.props.t('Subscription_Details.Name')}`, dataIndex: 'name' },
            { title: `${this.props.t('Subscription_Details.Valid_Form')}`, dataIndex: 'SubscriptionValidFrom' },
            { title: `${this.props.t('Subscription_Details.Valid_To')}`, dataIndex: 'SubscriptionValidTo' },
            { title: `${this.props.t('Subscription_Details.No_of_Concurrent_Users')}`, dataIndex: 'NumberOfConcurrentUsers', align: 'right' },
            { title: `${this.props.t('Subscription_Details.No_of_Warehouses')}`, dataIndex: 'NumberOfWarehouses', align: 'right' },
            { title: `${this.props.t('Subscription_Details.Activated_On')}`, dataIndex: 'ActivatedOn' },
            { title: `${this.props.t('Subscription_Details.Status')}`, dataIndex: 'ZOHO_Status' },
            { title: `${this.props.t('Subscription_Details.Plan')}`, dataIndex: 'ZOHO_Plan' },
            { title: `${this.props.t('Subscription_Details.Subscription')}`, dataIndex: 'ZOHO_Subscription' }
        ];
        this.Warehouse_Details_Columns = [
            { title: "WH Name", dataIndex: 'WHName' },
            { title: "WH Code", dataIndex: 'WHCode' },
            { title: `${this.props.t('Warehouse_Details.Warehouse_Type')}`, dataIndex: 'WarehouseType' },
            { title: `${this.props.t('Warehouse_Details.Location')}`, dataIndex: 'Location' },
            {
                title: "Is Active", dataIndex: 'IsActive',
                render: (text: any, record: any, index: any) =>
                    <span>
                        {text === "1" ? `${this.props.t('Warehouse_Details.Yes')}` : `${this.props.t('Warehouse_Details.No')}`}
                    </span>
            },
            {
                title: `${this.props.t('Warehouse_Details.Edit')}`,
                dataIndex: '',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <Link to={`${`/MasterData/NewWarehouse`}/${this.props.match.params.id}/${record.WarehouseID}`}>
                        <span>
                            <Tooltip placement="left" title={this.props.t('Warehouse_Details.Edit')}>
                                <EditOutlined />
                            </Tooltip>
                        </span>
                    </Link>,
            },
            {
                title: `${this.props.t('Warehouse_Details.Delete')}`,
                dataIndex: '',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <>
                        <span onClick={(event) => this.DeleteWarehouseShow(record)}>
                            <Tooltip placement="left" title="Delete" >
                                <DeleteOutlined />
                            </Tooltip>
                        </span>
                    </>
            },
        ];
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "AccountCode") {
            const re = /^[A-Za-z0-9]+$/;
            if (input === "" || (re.test(input))) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else if (e.target.name === "CompanyLegalName") {
            const re = /^[A-Za-z0-9-!@#$%*?. ]+$/;
            if (input === "" || (re.test(input))) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
        }
    }
    onChangeCheckBox = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.checked, sticky_show: false })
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
    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
    }
    public SaveAccount = async () => {
        if (this.state.Account === null || this.state.Account === undefined || this.state.Account === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Account_StickyMsg.Account_Name')}`);
            return false;
        }
        if (this.state.AccountCode === null || this.state.AccountCode === undefined || this.state.AccountCode === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Account_StickyMsg.Account_Code')}`);
            return false;
        }
        if (this.state.CompanyLegalName === null || this.state.CompanyLegalName === undefined || this.state.CompanyLegalName === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Account_StickyMsg.Company_Name')}`);
            return false;
        }
        let AccountID = this.props.match.params.id === undefined ? 0 : this.props.match.params.id;
        let SaveupdateAccountDetailsEntityObject: any = {
            accountID: AccountID,
            accountName: this.state.Account.trim(),
            accountCode: this.state.AccountCode.trim(),
            companyLegalName: this.state.CompanyLegalName.trim(),
            userID: this.UserInfo.UserID,
            logoPath: `${this.state.AccountCode}`,
            imageurl: this.state.bitecode === '' || this.state.bitecode === undefined || this.state.bitecode === null ? reactLocalStorage?.get('Image') : this.state.bitecode,
            ssoAccountID: 0,
            zohoAccountId: this.state.ZohoAccountId,
            type: this.state.FileType,
        };
        const res: any = await NewAccountStoreCreation.SaveAccountStore(SaveupdateAccountDetailsEntityObject);
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            if (ID === 3 || ID === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('Account_StickyMsg.Account_Saved')}`);
                setTimeout(() => {
                    LoginStoreCreation.LoadLoginStoreFromLocalStorage()
                    let LogoPathEntityObject = {
                        "accountID": this.UserInfo.AccountID.toString()
                    }
                    LoginStoreCreation.GetLogopath(LogoPathEntityObject)
                    this.componentDidMount();
                }, 2000)
            }
            else if (ID === 5) {
                this.stickyText(true, 'error', 'Error', `${this.props.t('Account_StickyMsg.Account_Name_Exist')}`);
            }
            else if (ID === 6) {
                this.stickyText(true, 'error', 'Error', `${this.props.t('Account_StickyMsg.Account_Code_Exist')}`);
            }
            else {
                this.stickyText(true, 'error', 'Error', `${this.props.t('Account_StickyMsg.Account_Failed ')}`);
            }
        }
        else {
            this.stickyText(true, 'error', 'Error', `${this.props.t('Account_StickyMsg.Account_Failed ')}`);
        }
    }
    async DeleteWarehouseShow(record: any) {
        this.setState({
            sticky_show:false,
            WarehouseID: record.WarehouseID,
            DeleteConfirmationShow: true,
            DeleteMessage: `${this.props.t('Account_StickyMsg.Delete_Conf_WHouse')}`
        })
    }
    DeleteWarehouse = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {
            let DeleteWarehouseEntityObject: any = {
                warehouseID: this.state.WarehouseID.toString(),
            }
            const res: any = await this.NewAccountobj.DeleteWarehouseService(DeleteWarehouseEntityObject);
            if (res.status === 200) {
                let tempData = JSON.parse(res.data.result)
                if (tempData === 1) {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('Account_StickyMsg.Deleted_Warehouse')}`);
                    this.componentDidMount();
                    return false;
                }
                else if (tempData === 2) {
                    this.stickyText(true, 'error', 'Error', "Could not delete since zone/dock is mapped");
                    return false;
                }
                else if (tempData === -1) {
                    this.stickyText(true, 'error', 'Error', "Unable to delete the WH as it contains stock");
                    return false;
                }
            }
            this.componentDidMount();
        }
    }
    getBase64 = (file: any) => {
        return new Promise(resolve => {
            let reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                var imgCode: any = "";
                imgCode = reader.result;
                var img_bin = imgCode.split(",")
                this.setState({ bitecode: img_bin[1], sticky_show: false })
                resolve(this.state.StatebaseURL);
                var time = new Date();
                var date = time.getDate();
                var time1 = time.getHours();
                var datetime = date + '_' + time1
                var imgName = file.name.split(".")
                var name = this.state.AccountCode + "_" + datetime + "." + imgName[imgName.length - 1];
                this.setState({ FileName: name, sticky_show: false })
                return this.state.FileName
            };
            return this.state.bitecode;
        });
    };
    handleFileInputChange = (e: any) => {
        let dataSize = e.target.files[0].size
        if (dataSize < 5242880) {
            const myArray = e.target.files[0].name.split(".");
            var ErrorMessage = myArray[myArray.length - 1];
            if (ErrorMessage !== "png" && ErrorMessage !== "jpg" && ErrorMessage !== "jpeg" && ErrorMessage !== "PNG" && ErrorMessage !== "JPEG" && ErrorMessage !== "JPG") {
                this.setState({ bitecode: "", FileName: "", })
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('Account_StickyMsg.Valid_Format_File')}`);
                const file: any = document.querySelector('.file');
                if (file !== null) {
                    file.value = '';
                }
                this.forceUpdate();
                return false
            }
            this.setState({ filepath: e.target.files[0].name })
            this.setState({ ...this.state, [e.target.files[0]]: e.target.value, sticky_show: false })
            let { file } = this.state;
            file = e.target.files[0];
            this.getBase64(file)
                .then(result => {
                    file["base64"] = result;
                })
                .catch(err => {
                });
            this.setState({
                file: e.target.files[0],
                FileType:ErrorMessage
            });
        }
        else {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Account_StickyMsg.File_MB')}`);
            this.setState({
                file: ""
            });
            const file: any = document.querySelector('.file');
            if (file !== null) {
                file.value = '';
            }
            this.forceUpdate();
        }
    };
    getBaseone64 = (file: any) => {
        return new Promise(resolve => {
            // let fileInfo;
            //let fileInfo;
            // Make new FileReader
            let reader = new FileReader();

            // Convert the file to base64 text
            reader.readAsDataURL(file);

            // on reader load somthing...
            reader.onload = () => {
                // Make a fileInfo Object
                // //console.log("Called", reader);
                // //console.log(reader.result);
                var imgCode: any = "";
                imgCode = reader.result;
                var img_bin = imgCode.split(",")
                //console.log(img_bin[1])
                this.setState({ bitecode1: img_bin[1], sticky_show: false })

                //console.log(this.state.bitecode)

                //console.log(this.state.baseURL);
                resolve(this.state.StatebaseURL);
                var time = new Date();
                var date = time.getDate();
                var time1 = time.getHours();
                var datetime = date + '_' + time1
                //console.log(time)
                var imgName = file.name.split(".")
                //console.log(imgName[imgName.length - 1])
                var name = this.state.AccountCode + "_i" + datetime + "." + imgName[imgName.length - 1];
                //console.log(name)
                this.setState({ filename1: name, sticky_show: false })
                //console.log(this.state.FileName)
                return this.state.filename1
            };
            //console.log(fileInfo);
            return this.state.bitecode1;
        });
    };
    handleFileInputChangeone = (e: any) => {
        let dataSize = e.target.files[0].size
        if (dataSize < 5242880) {
            const myArray = e.target.files[0].name.split(".");
            var ErrorMessage = myArray[myArray.length - 1];
            if (ErrorMessage !== "png" && ErrorMessage !== "jpg" && ErrorMessage !== "jpeg" && ErrorMessage !== "PNG" && ErrorMessage !== "JPEG" && ErrorMessage !== "JPG") {
                this.setState({ bitecode1: "", Filename1: "", })
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('Account_StickyMsg.Valid_Format_File')}`);
                const file: any = document.querySelector('.file');
                if (file !== null) {
                    file.value = '';
                }
                this.forceUpdate();
                return false
            }
            ////console.log(e.target.files[0].name);
            this.setState({ filepath1: e.target.files[0].name })
            this.setState({ ...this.state, [e.target.files[0]]: e.target.value, sticky_show: false })
            let { fileone } = this.state;
            ////console.log(file.name)
            fileone = e.target.files[0];

            // let fsize=file.size
            this.getBaseone64(fileone)
                .then(result => {
                    fileone["base64"] = result;
                    ////console.log("File Is", file["base64"]);
                })
                .catch(err => {
                    //console.log(err);
                });
            this.setState({
                fileone: e.target.files[0]
            });
        }
        else {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('Account_StickyMsg.File_MB')}`);
            this.setState({
                file: ""
            });
            const file: any = document.querySelector('.file');
            if (file !== null) {
                file.value = '';
            }
            this.forceUpdate();
        }
    };
    async componentDidMount() {
        document.title = "FalconWMS - Account Registration"
        var AccountID = this.props.match.params.id
        if (AccountID === undefined) {
            AccountID = 0;
        }
        else {
            AccountID = Number(this.props.match.params.id)
            let AccountDetailsEntityObject: any = {
                userID_New: this.UserInfo.UserID,
                accountID_New: this.UserInfo.AccountID,
                accountID: AccountID
            };
            let WarehouseDetailsEntityObject: any = {
                userID: this.UserInfo.UserID,
                accountid: this.UserInfo.AccountID
            }
            NewAccountStoreCreation.getWarehouseDetailsStore(WarehouseDetailsEntityObject);
            const res: any = await NewAccountStoreCreation.getAccountDetailsService(AccountDetailsEntityObject)
            if (res.status === 200) {
                var getData = res.data.result
                var UserInfo = JSON.parse(getData.userInfo)
                reactLocalStorage.set('Image', getData.base64Image)
                this.setState({
                    Account: UserInfo[0].Account,
                    AccountCode: UserInfo[0].AccountCode,
                    AccountID: UserInfo[0].AccountID,
                    AccountSince: UserInfo[0].AccountSince,
                    CompanyLegalName: UserInfo[0].CompanyLegalName,
                    LogoPath: UserInfo[0].LogoPath,
                    Image: "data:image/png;base64,"+getData.base64Image,
                    SSOAccountId: UserInfo[0].SSOAccountId,
                    SubscriptionID: UserInfo[0].SubscriptionID,
                    ZohoAccountId: UserInfo[0].ZohoAccountId
                });
            }
            else {
                LoginStoreCreation.ErrorURL(true)
            }
        }
    }

    public render() {
        const { t } = this.props;
        const { WarehouseDetails } = NewAccountStoreCreation;
        const AccountData = this.state;
        const idURL = this.props.match.params.id === undefined ? this.props.match.params.id : parseInt(this.props.match.params.id);
        return (
            <div>
                <Content>
                    <>
                        {
                            this.state.DeleteConfirmationShow ?
                                <DeleteConfirmationComponent
                                    display={this.state.DeleteConfirmationShow}
                                    DeleteMessageTitle={this.state.DeleteMessageTitle}
                                    DeleteMessage={this.state.DeleteMessage}
                                    sendData={this.DeleteWarehouse}
                                />
                                :
                                <></>
                        }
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
                    <div className="site-layout-background layout_height" >
                        <Card>
                            <Row>
                                <Col span={21}>
                                </Col>
                                <Col span={3} className="gutter-row button-alignment">
                                    <NavLink className="nav-link " exact to='/MasterData/AccountList'>
                                        <Button ><RollbackOutlined />{t('Account_Details.Back_To_List')}</Button>
                                    </NavLink>
                                </Col>
                            </Row>
                            <Collapse defaultActiveKey={['1', "2", "3", "4"]} >
                                <Panel header={t('Account_Details.Account_Details')} key="1">
                                    <Row gutter={24}>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="Account"
                                                    maxLength={20}
                                                    onChange={this.handleChange}
                                                    value={AccountData.Account}
                                                /><label>{t('Account_Details.Account_Name')}</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="ZohoAccountId"
                                                    onChange={this.handleChange}
                                                    disabled={true}
                                                    defaultValue={AccountData.ZohoAccountId}
                                                /><label>{t('Account_Details.Zoho_Account_Code')}</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="AccountCode"
                                                    maxLength={9}
                                                    onChange={this.handleChange}
                                                    value={AccountData.AccountCode}
                                                /><label>{t('Account_Details.Account_Code')}</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="CompanyLegalName"
                                                    maxLength={255}
                                                    onChange={this.handleChange}
                                                    value={AccountData.CompanyLegalName}
                                                /><label>{t('Account_Details.Company_Name')}</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                    </Row>
                                    <fieldset className="field">
                                    <legend className="legend_style">{t('Account_Details.Account_Logo')}</legend>
                                    <Row gutter={24}>
                                        <Col span={12}><b>{t('Account_Details.Web_Application')}</b></Col>
                                        <Col span={12}><b>{t('Account_Details.Mobile_Application')}</b></Col>
                                    </Row>
                                    <Row gutter={24}>
                                        <Col span={12}>
                                            <input
                                                type="file"
                                                name="file"
                                                className='file'
                                                style={{ width: "290px" }}
                                                defaultValue={AccountData.LogoPath}
                                                onChange={this.handleFileInputChange}
                                                accept="image/jpg, image/png"
                                            />
                                            <br />
                                            <span className='txt-clr' style={{ fontSize: "9px", fontWeight: 600, }}> {t('Account_Details.Logo')}</span>
                                            <span className='txt-clr' style={{ fontSize: "9px", fontWeight: 600 }}> {t('Account_Details.Logo1')}</span>

                                            {
                                                this.state.FileName === "" ?
                                                    <span className="account_img_path">{AccountData.LogoPath} </span>
                                                    :
                                                    <></>
                                            }
                                        </Col>
                                        <Col span={12}>
                                            <input
                                                type="file"
                                                name="fileone"
                                                style={{ width: "290px" }}
                                                className='file'
                                                defaultValue={AccountData.iconePath}
                                                onChange={(e) => this.handleFileInputChangeone(e)}
                                                accept="image/jpg, image/png"
                                            />
                                            <span className="account_img_iconpath">{AccountData.iconePath} </span>
                                            <br />
                                            <span className='txt-clr' style={{ fontSize: "9px", fontWeight: 600 }}> {t('Account_Details.Logo_Mobile1')}</span>
                                            <span className='txt-clr' style={{ fontSize: "9px", fontWeight: 600 }}> {t('Account_Details.Logo_Mobile2')}</span>
                                        </Col>
                                    </Row>
                                    <Row gutter={24}>
                                        <Col span={12}>
                                            {
                                                (this.state.Image !== '') ?
                                                    <img src={this.state.Image} alt="Account Logo" style={{ 'height': '40px', 'width': '150px' }} />
                                                    :
                                                    <></>
                                            }
                                        </Col>
                                        <Col span={12}>
                                            {
                                                (this.state.Image !== '') ?
                                                    <img src={this.state.Image}  alt="Account icon" style={{ 'height': '40px', 'width': '150px' }} />
                                                    :
                                                    <></>
                                            }
                                        </Col>
                                    </Row>
                                </fieldset>
                                    <Row gutter={24}>
                                        <Col span={19}></Col>
                                        <Col span={5} className="gutter-row button-alignment">
                                            <Button onClick={this.SaveAccount}>{t('Account_Details.Update_Account')}<SaveOutlined /></Button>
                                        </Col>
                                    </Row>
                                </Panel>
                                {
                                    this.props.match.params.id !== undefined ?
                                        <>
                                            <Panel header={t('Warehouse_Details.Warehouse_Details')} key="3">
                                                <Row gutter={16}>
                                                    <Col span={18}>
                                                    </Col>
                                                    <Col span={6} className="gutter-row button-alignment">
                                                        <div className="btn__align">
                                                            <NavLink className="nav-link" exact to={`${`./../NewWarehouse`}/${this.props.match.params.id}/0`}>
                                                                <Button >{t('Warehouse_Details.Create_Warehouse')} <PlusOutlined /></Button>
                                                            </NavLink>
                                                        </div>
                                                    </Col>
                                                </Row>
                                                <Row gutter={16}>
                                                    <Col span={24} className='Table_Scroll'>
                                                        <Table
                                                            columns={this.Warehouse_Details_Columns}
                                                            className="table-striped-rows"
                                                            rowKey="UniqueID"
                                                            dataSource={WarehouseDetails}
                                                            onChange={onChange}
                                                            pagination={{
                                                                pageSizeOptions: pageSizeOptions,
                                                                showSizeChanger: true,
                                                                defaultPageSize: 10,
                                                                hideOnSinglePage: WarehouseDetails !== undefined ? WarehouseDetails.length <= 25 ? true : false : true
                                                            }}
                                                        />
                                                    </Col>
                                                </Row>
                                            </Panel>
                                            <Panel header={t('User_Details.User_Details')} key="4">
                                                <Userdetails AccountID={idURL} />
                                            </Panel>
                                        </> : null
                                }
                            </Collapse>
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(NewAccount)