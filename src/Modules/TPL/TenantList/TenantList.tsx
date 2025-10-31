import { observer } from 'mobx-react';
import React from 'react';
import { Layout, Row, Col, Button, Table, Tooltip, Card } from 'antd';
import { PlusOutlined, EditOutlined, SearchOutlined } from '@ant-design/icons';
import { Link, NavLink } from 'react-router-dom';
import { ITenantList } from './TenantListUtils';
import { TenantListStoreCreation } from './TenantListStore.store';
import { Service } from '../../../common/axiosSetup';
import { IKeyValueData } from '../AccountList/AccountListUtils';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { TenantListService } from './TenantListService.service';
import { UserInfoEntity } from './../../General/Login/LoginUtils'
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';

const { Content } = Layout;

@observer
class TenantList extends React.Component<any, ITenantList> {
    Service: Service;
    DropdownServiceobj: CommonAutoCompleteServices;
    TenantListServiceobj: TenantListService;
    columns: any = [];
    TenantListEntityObject: any = [];
    TenantDropdownEntityObject: any = [];
    UserInfo: UserInfoEntity;

    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.TenantListServiceobj = new TenantListService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            dropdownData: [],
            TenantID: 0,
            Tenant: '',
            pagination: [],
            current: 1,
            pageSize: 10,

        }
        this.columns = [
            { title: `${this.props.t('TenantList.Tenant')}`, dataIndex: 'TenantName' },
            { title: `${this.props.t('TenantList.Tenant_Code')}`, dataIndex: 'CompanyDBA' },
            { title: `${this.props.t('TenantList.Warehouse_Code')}`, dataIndex: 'WHCode' },
            { title: `${this.props.t('TenantList.Tenant_Since')}`, dataIndex: 'CustomerSince' },
            { title: `${this.props.t('TenantList.Status')}`, dataIndex: 'Tenantstatus' },
            {
                title: `${this.props.t('TenantList.Edit')}`,
                dataIndex: '',
                key: 'x',
                align: 'center',
                render: (text: any, record: any, index: any) =>
                    <Link to={`${`/MasterData/TenantDetails`}/${record.TenantID}`}>
                        <span><Tooltip placement="left" title={this.props.t('TenantList.Edit')}>
                            <EditOutlined />
                        </Tooltip>
                        </span>
                    </Link>,
            },
        ];
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, Tenant: '', dropdownData: [] })
        }
        let TenantDropdownEntityObject: any = {
            flag: 0,
            accountID: this.UserInfo.AccountID
        };
        const res: any = await this.DropdownServiceobj.getGetTenantDropdown_AccountService(TenantDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            getData = getData.length ? getData : 0;
            var tempData: IKeyValueData[] = [];
            if (getData) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
                }
                this.setState({ dropdownData : tempData });
            }
        }
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, Tenant: data[0].value, dropdownData: [] })
    }
    GetListBySearch() {
        this.forceUpdate();
        this.TenantListEntityObject =
        {
            "TenantID": this.state.TenantID,
            "orderby": 0,
            "orderbyText": "",
            "searchData": "",
            "AccountID_New": this.UserInfo.AccountID,
            "UserTypeID_New": this.UserInfo.UserID,
            "TenantID_New": 0,
            "UserID_New": this.UserInfo.UserID,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        };
        TenantListStoreCreation.getTenantListStore(this.TenantListEntityObject);
    }
    componentDidMount() {
        document.title = "FalconWMS - Tenant List"
        this.TenantListEntityObject =
        {
            "TenantID": this.state.TenantID,
            "orderby": 0,
            "orderbyText": "",
            "searchData": "",
            "AccountID_New": this.UserInfo.AccountID,
            "UserTypeID_New": this.UserInfo.UserTypeID,
            "TenantID_New": 0,
            "UserID_New": this.UserInfo.UserID,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        TenantListStoreCreation.getTenantListStore(this.TenantListEntityObject);
    }
    public render() {
        const { TenantList } = TenantListStoreCreation;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <Card>
                            <Row>
                                <Col className="gutter-row"  xs={24} md={12} lg={12} xl={12}></Col>
                                <Col className="gutter-row" xs={24} md={6} lg={6}  xl={6}>
                                    <div className="divFlex" >
                                        <Autocomplete
                                            options={this.state.dropdownData}
                                            onValueSelect={this.onSelectTenant}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key="Tenant"
                                            label={this.props.t('TenantList.Tenant')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" xs={24} md={6} lg={6}  xl={6}>
                                    <Button onClick={() => this.GetListBySearch()}>{this.props.t('TenantList.Search')} <SearchOutlined /></Button>
                                    <NavLink className="nav-link" exact to='/MasterData/TenantDetails'>
                                        <Button style={{ padding: '5px 10px' }}>{this.props.t('TenantList.Add')}<PlusOutlined /></Button>
                                    </NavLink>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24} className='Table_Scroll'>
                                    <Table
                                        className="table-striped-rows"
                                        rowKey="UniqueID"
                                        columns={this.columns}
                                        dataSource={TenantList}
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: TenantList !== undefined ? TenantList.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Card>

                    </div>
                </Content>
            </div>
        )
    }
}
export default withTranslation()(TenantList)