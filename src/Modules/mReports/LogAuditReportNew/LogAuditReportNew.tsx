import { Row, Col, Layout, Button, Table, Card } from 'antd'
import {
    SearchOutlined, ClearOutlined, EyeOutlined, CalendarOutlined
} from '@ant-design/icons';
import React from 'react';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { IKeyValueData } from '../../TPL/AccountList/AccountListUtils';
import { Service } from '../../../common/axiosSetup';
import { LogAuditStoreCreation } from '../../mReports/LogAuditReportNew/LogAuditReportNewStore.store'
import { observer } from 'mobx-react';
import StickyText from '../../../common/StickyText/StickyText';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { LogAuditReportService } from './LogAuditReportNewService.service';
import { get } from 'http';

const { Content } = Layout;


interface ILogAuditReports {
    AccountDropdownData: IKeyValueData[],
    UserDropdownData: IKeyValueData[],
    Account: string;
    AccountID: number
    FirstName: string;
    UserID: number;
    sticky_show: boolean
    sticky_type: string
    sticky_title: string
    sticky_message: string
    FromDate: string
    ToDate: string
    IPAddress: string
}
@observer
class LogAuditReportNew extends React.Component<any, ILogAuditReports> {
    columns: any = [];
    data: any = [];
    columns1: any = [];
    data1: any = [];
    AccountEntityObject: any = [];
    UserEntityObject: any = [];
    LogAuditServiceEntityObj: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    LogAuditReportServiceobj: LogAuditReportService;
    Service: Service;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.LogAuditReportServiceobj = new LogAuditReportService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            Account: '',
            AccountID: 0,
            AccountDropdownData: [],
            UserDropdownData: [],
            FirstName: '',
            UserID: 0,
            //
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            FromDate: '',
            ToDate: '',
            IPAddress: ''
        }
        this.columns = [
            { title: `${this.props.t('LogAuditReport.S_No')}`, render: (text: any, record: any, index: any) => `${index + 1}` },
            // { title: `${this.props.t('LogAuditReport.Account_Name')}`, dataIndex: 'Account' },
            { title: `${this.props.t('LogAuditReport.Client_IP')}`, dataIndex: 'IPAddress' },
            { title: "Device ID", dataIndex: 'DeviceID' },
            { title: `${this.props.t('LogAuditReport.User_Name')}`, dataIndex: 'UserName' },
            { title: `${this.props.t('LogAuditReport.Session_Begin')}`, dataIndex: 'LogInTime' },
            // { title: `${this.props.t('LogAuditReport.Session_Duration')}`, dataIndex: 'SessionTime' },
            // { title: `${this.props.t('LogAuditReport.Session_End')}`, dataIndex: 'LogOutTime' }
            {
                title: `${this.props.t('Account.Action')}`, render: (text: any, record: any, index: any) =>
                    <Button onClick={() => this.clearLoginData(record)}>
                        Logout
                    </Button>
            }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            AccountDropdownData: [],
            UserDropdownData: [],
        })
    }
    LogUserAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ UserID: 0, FirstName: '' })
        }
        this.ClearDropdownData();
        this.UserEntityObject = {
            "userIDNew": this.UserInfo.UserID,
            "tenantId": 0,
            "AccountID": this.UserInfo.AccountID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.getUserDropdownService(this.UserEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].UserID, value: getData[i].FirstName })
            }
        }
        this.setState({ UserDropdownData: tempData, sticky_show: false })
    }
    onSelectLogUser = (data: IKeyValueData[]) => {
        this.setState({ UserID: data[0].key, FirstName: data[0].value })
        this.ClearDropdownData();
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value })
    }
    clear = () => {
        this.setState({
            AccountID: 0,
            Account: '',
            UserID: 0,
            IPAddress: '',
            FirstName: '',
            FromDate: '',
            ToDate: '',
            sticky_show: false
        })
        LogAuditStoreCreation.ClearStore();
    }
    async ViewReport() {
        this.LogAuditServiceEntityObj = {
            "UserID": this.state.UserID,
            "LoginUserID": this.UserInfo.UserID,
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "AccountID_New": this.UserInfo.AccountID,
            "TenantID_New": this.UserInfo.TenantID,
            "IPAddress": this.state.IPAddress
        }
        const res: any = await LogAuditStoreCreation.GetLogAuditDataStore(this.LogAuditServiceEntityObj);
        if (res.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('LogAuditReport_StickyMsg.No_data_found'));
        }
    }

    clearLoginData = async (record:any) => {
        this.LogAuditServiceEntityObj = {
            "UserID": record.UserID,
            "LoginUserID": this.UserInfo.UserID,
            "AccountID_New": this.UserInfo.AccountID,
            "IPAddress": this.state.IPAddress
        }
        const res: any = await this.LogAuditReportServiceobj.clearLogAuditDataService(this.LogAuditServiceEntityObj);
        const getData = JSON.parse(res.data.result).Table[0].N;
        if (res.status === 200) {
            if (getData.includes("Success")) {
                this.stickyText(true, 'success', 'Success', getData);
                this.ViewReport();
            }
            else if (getData.includes("Error")) {
                this.stickyText(true, 'warning', 'Warning', getData);
            }
            else {
                this.stickyText(true, 'warning', 'Warning', getData);
            }
        }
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
    getDatafromChild(val: boolean) {
        this.setState({ sticky_show: val })
    }
    async componentDidMount() {
        document.title = "FalconWMS - Log Audit Report";
        LogAuditStoreCreation.ClearStore();
        this.LogAuditServiceEntityObj = {
            "UserID": this.state.UserID,
            "LoginUserID": this.UserInfo.UserID,
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "AccountID_New": this.UserInfo.AccountID,
            "TenantID_New": this.UserInfo.TenantID,
            "IPAddress": this.state.IPAddress
        }
        LogAuditStoreCreation.GetLogAuditDataStore(this.LogAuditServiceEntityObj);
    }
    render() {
        const { LogAuditReturns } = LogAuditStoreCreation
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
                                        sendData={this.getDatafromChild}
                                        key={this.state.sticky_title} />
                                    :
                                    <></>
                            }
                        </>
                        <Card>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.UserDropdownData}
                                            onValueSelect={this.onSelectLogUser}
                                            AutocompleteOnChange={this.LogUserAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.FirstName}
                                            key={this.state.FirstName}
                                            label={this.props.t('LogAuditReport.User')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                {/* <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required
                                            name="IPAddress"
                                            value={this.state.IPAddress}
                                            onChange={this.handleChange}
                                            autoComplete='off'
                                            maxLength={50}
                                        />
                                        <label>IP Address</label>
                                    </div>
                                </Col> */}
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="FromDate"
                                            max={this.state.ToDate}
                                            value={this.state.FromDate}
                                            onChange={this.handleChange}
                                        />
                                        <label>{this.props.t('LogAuditReport.From_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="ToDate"
                                            min={this.state.FromDate}
                                            value={this.state.ToDate} onChange={this.handleChange}
                                        />
                                        <label>{this.props.t('LogAuditReport.To_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            {/* </Row>
                            <Row gutter={16}> */}
                                <Col className="gutter-row button-alignment View_Report" span={6}>
                                    <Button onClick={() => this.ViewReport()}>{this.props.t('LogAuditReport.View_Report')}<EyeOutlined /></Button>
                                    <Button onClick={this.clear}>{this.props.t('LogAuditReport.Clear')}<ClearOutlined /></Button>
                                </Col>
                            </Row>
                            {LogAuditReturns.length <= 0 ? <></> :
                                <>
                                    <Row gutter={16}>
                                        <Col span={24}>
                                            <Table
                                                rowKey="UniqueID"
                                                className="table-striped-rows"
                                                columns={this.columns}
                                                dataSource={LogAuditReturns}
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: LogAuditReturns !== undefined ? LogAuditReturns.length <= 25 ? true : false : true
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                    {/* <Row gutter={16}>
                                        <Col className="gutter-row button-alignment View_Report" span={24}>
                                            <Button onClick={() => this.clearLoginData()}>
                                                Logout
                                            </Button>
                                        </Col>
                                    </Row> */}
                                </>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(LogAuditReportNew);