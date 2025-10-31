import { observer } from 'mobx-react';
import React from 'react';
import 'antd/dist/antd.css';
import { IAccountList, IKeyValueData, GetAccountDropdownData } from './AccountListUtils';
import { Layout, Row, Col, Button, Table, Tooltip, Card } from 'antd';
import { AccountListStoreCreation } from './AccountListStore.store';
import { SearchOutlined, PlusOutlined, EditOutlined } from '@ant-design/icons';
import { Link, NavLink } from 'react-router-dom';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { LoginStoreCreation } from './../../General/Login/LoginStore.store';
import { UserInfoEntity } from './../../General/Login/LoginUtils'
import { pageSizeOptions } from '../../../Auth/Api/Env';
import StickyText from '../../../common/StickyText/StickyText';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';

const { Content } = Layout;
declare global {
    interface Window {
        callfromIndex(): void;
        getPrintersList(): any
    }
}

@observer
class AccountList extends React.Component<any, IAccountList> {
    AccountList_Columns: any = [];
    DropdownServiceobj: DropdownService;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.DropdownServiceobj = new DropdownService();
        
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            dropdownData: [],
            AccountID: this.UserInfo.AccountID,
            Account: '',
            UserTypeID: this.UserInfo.UserTypeID,
            TenantID: this.UserInfo.TenantID,
            UserID: this.UserInfo.UserID,
            spin_loading: false,
            sticky_show: false,
            sticky_type: "",
            sticky_title: "",
            sticky_message: ""
        }
        this.AccountList_Columns = [

            // { title: `${this.props.t('Account.Account')}`, dataIndex: 'Account' },
            { title: `${this.props.t('Account.Account')}`, dataIndex: 'AccountCode' },
            { title: `${this.props.t('Account.Company_Name')}`, dataIndex: 'CompanyLegalName' },
            { title: `${this.props.t('Account.Account_Since')}`, dataIndex: 'AccountSince' },
            {
                title: `${this.props.t('Account.Action')}`,
                dataIndex: '',
                align: 'center',
                render: (text: any, record: any, index: any) =>
                    <Link to={`${`/MasterData/AccountDetails`}/${record.AccountID}`}>
                        <span><Tooltip placement="left" title={this.props.t('Account.Action')}>
                            <EditOutlined />
                        </Tooltip>
                        </span>
                    </Link>,
            }
        ];
    }

    AccountAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ AccountID: this.UserInfo.AccountID, Account: prefix, dropdownData: [] })
        }
        let AccountListEntityObject: any = {
            userTypeID_New: this.UserInfo.UserTypeID,
            tenantID_New: this.UserInfo.TenantID,
            userID_New: this.UserInfo.UserID,
            accountID_New: this.UserInfo.AccountID,
        }
        const res : any = await this.CommonAutoCompleteServicesObj.getAccountDropdownService(AccountListEntityObject);
        var tempData: IKeyValueData[] = [];
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result)
            var getData1: GetAccountDropdownData[] = getData.length === 0 || getData === undefined || getData === null ? 0 : getData;
            if (!getData1) {
                this.stickyText(true, 'error', 'Error', `${this.props.t('Account.No_data_found')}`);
                this.setState({ dropdownData: [] });
                return false;
            }
            else {
                for (var i = 0; i < getData1.length; i++) {
                    tempData.push({ key: getData1[i].AccountID, value: getData1[i].Account })
                }
                this.setState({ dropdownData: tempData });
            }
        }
    }
    onSelectAccount = (data: IKeyValueData[]) => {
        this.setState({ AccountID: data[0].key, Account: data[0].value, dropdownData: [], sticky_show: false })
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

    GetListBySearch() {
        let AccountListEntityObject: any = {
            userTypeID_New: this.UserInfo.UserTypeID,
            tenantID_New: this.UserInfo.TenantID,
            userID_New: this.UserInfo.UserID,
            accountID_New: this.state.AccountID
        }
        AccountListStoreCreation.getAccountListStore(AccountListEntityObject);
    }
    componentDidMount = async () => {

        document.title = "FalconWMS - Account List";
        let AccountListEntityObject: any = {
            userTypeID_New: this.UserInfo.UserTypeID,
            tenantID_New: this.UserInfo.TenantID,
            userID_New: this.UserInfo.UserID,
            accountID_New: this.UserInfo.AccountID,
        }
        AccountListStoreCreation.getAccountListStore(AccountListEntityObject);
    }
    public render() {
        const { AccountList } = AccountListStoreCreation;
        return (

            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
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
                        <Card>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={14}>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.dropdownData}
                                            onValueSelect={this.onSelectAccount}
                                            AutocompleteOnChange={this.AccountAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.AccountID}
                                            label="Search Account"
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={4}>
                                    <Button onClick={() => this.GetListBySearch()}>Search <SearchOutlined /></Button>
                                    {/* <NavLink className="nav-link" exact to='./NewAccount'>
                                                <Button style={{ padding: '5px 10px' }}>Add<PlusOutlined /></Button>
                                            </NavLink> */}
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24}>
                                    <Table
                                        className="table-striped-rows"
                                        rowKey="UniqueID"
                                        columns={this.AccountList_Columns}
                                        dataSource={AccountList}
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: AccountList !== undefined ? AccountList.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}

export default withTranslation()(AccountList);
