import { Button, Col, Row, Layout, Table, Modal, Tooltip, Card } from 'antd';
import { SearchOutlined, UndoOutlined, QuestionCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import React, { MouseEventHandler } from 'react';
import { Service } from '../../../common/axiosSetup';
import { observer } from 'mobx-react';
import { IDetailsProps, IKeyValueData, IRevertInbound } from './RevertInboundUtils';
import { RevertInboundStoreCreation } from './RevertInboundStore.store';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { RevertInboundService } from './RevertInboundService.service';
import Checkbox from 'antd/lib/checkbox/Checkbox';
import { Link } from 'react-router-dom';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

@observer
class RevertInbound extends React.Component<any, IDetailsProps, IRevertInbound> {
    Service: Service;
    RevertInboundServiceObj: RevertInboundService;
    RevertInbound_columns: any = [];
    GRNModalColumns: any = [];
    RevertInbound_data: any = [];
    TenantEntityObject: any = [];
    RevertInboundNumbersEntityObject: any = [];
    RevertInboundEntityObject: any = [];
    RevertGRNEntityObject: any = [];
    GRNUpdateDetailsEntityObject: any = [];
    RevertShipmmentExpectedEntityObject: any = [];
    RevertShipmmentReceivedEntityObject: any = [];
    RevertShipmmentVerificationEntityObject: any = [];
    RevertShipmmentCloseEntityObject: any = [];
    handleOk: () => void;
    handleCancel: any;
    UserInfo: UserInfoEntity;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.RevertInboundServiceObj = new RevertInboundService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TenantDropdownData: [],
            StoreRefDropdownData: [],
            spin_loading: false,
            TenantID: 0,
            TenantName: '',
            InboundID: 0,
            StoreRefNo: '',
            loading: false,
            visible: false,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            GRNIDs: '',
            GRNIDsArray: []
        }
        this.RevertInbound_columns = [
            { title: `${this.props.t('RevertInbound.Store_Ref_No')}`, dataIndex: 'StoreRefNo' },
            { title: `${this.props.t('RevertInbound.Shipment_Type')}`, dataIndex: 'ShipmentType' },
            {
                title: `${this.props.t('RevertInbound.Doc_Rcvd_Date')}`, dataIndex: 'DocReceivedDate',
                render: (text: any, record: any, index: any) =>
                    {
                        return (
                            <span>  { DateFormatStoreCreation.RevertInboundDateFormat1(text) } <br/> {DateFormatStoreCreation.RevertInboundDateFormat2(text)}</span>
                        )
                    }
            },
            { title: `${this.props.t('RevertInbound.Tenant')}`, dataIndex: 'CompanyName', width: 10 },
            { title: `${this.props.t('RevertInbound.Supplier')}`, dataIndex: 'SupplierName' },
            {
                title: `${this.props.t('RevertInbound.Shipment_Exp_Date')}`, dataIndex: 'ShipmentExpectedDate',
                render: (text: any, record: any, index: any) =>
                    <>
                        <span> {text === null ? '' : <>{DateFormatStoreCreation.DateFormat(text)} </>}</span><br />
                        <Tooltip title="Revert Shipment Expected">
                            <span className='cursor_pointer' onClick={() => this.RevertShipmmentExpected(record)} style={{ 'display': 'flex', 'color': 'Red' }}> {text === null ? '' : `${this.props.t('RevertInbound.Revert_Expected')}`}</span>
                        </Tooltip>
                    </>
            },
            {
                title: `${this.props.t('RevertInbound.Shipment_Rcvd_Dt')}`, dataIndex: 'ShipmentReceivedOn',
                render: (text: any, record: any, index: any) =>
                    <>
                        <span> {text === null ? '' : <>{DateFormatStoreCreation.DateFormat(text)} </>}</span><br />
                        <Tooltip title="Revert Shipment Received">
                            <span className='cursor_pointer' onClick={() => this.RevertShipmmentReceived(record)} style={{ 'display': 'flex', 'color': 'Red' }}> {text === null ? '' : `${this.props.t('RevertInbound.Revert_Received')}`}</span>
                        </Tooltip>
                    </>
            },
            {
                title: `${this.props.t('RevertInbound.WH_Code')}`, dataIndex: 'WHCode',
                render: (text: any, record: any, index: any) =>
                    <>
                        <span> {text}</span><br />
                        <span style={{ 'display': 'flex', 'color': 'red' }}> {record.InBoundStatusID === 3 ? `${this.props.t('RevertInbound.Received')}` : ''}</span>
                    </>

            },
            { title: `${this.props.t('RevertInbound.Status')}`, dataIndex: 'InboundStatus' },
            {
                title: `${this.props.t('RevertInbound.Revert_GRN')}`,
                dataIndex: '',
                textAlign: 'center',
                width: 110,
                render: (text: any, record: any, index: any) =>
                    <span className='cursor_pointer' onClick={() => this.ShowModalRevertGRN(record)} style={{ 'display': 'flex', 'color': 'blue' }}><UndoOutlined style={{ fontSize: 20, lineHeight: 2 }} />&nbsp;&nbsp;<span style={{ display: 'flex', marginTop: 10 }}>{this.props.t('RevertInbound.Revert_GRN')}</span></span>

            },
            {
                title: `${this.props.t('RevertInbound.Close')}`, dataIndex: 'Close',
                render: (text: any, record: any, index: any) =>
                    <>
                        <span style={{ 'display': 'flex' }} >
                            <span onClick={() => this.RevertShipmmentClose(record)}><CloseCircleOutlined style={{ fontSize: 20, marginTop: 0 }} /> </span>
                            &nbsp;&nbsp;&nbsp;
                            <span>
                                <Tooltip placement="bottom"
                                    title= {this.props.t('RevertInbound.Close_Shipment_Closes_the_shipment_and_its_linked_transactions_However_the_shipment_should_be_reverted_to_its_initiated_status_and_release_any_inventory_received_with_this_shipment_This_is_an_irreversiable_process_hence_a_carefull_use_of_this_feature_is_recommended')}>
                                    <QuestionCircleOutlined style={{ fontSize: 20 }} />
                                </Tooltip>
                            </span>
                        </span>
                    </>
            }
        ];
        //model pop up
        this.GRNModalColumns = [
            { title: `${this.props.t('RevertInbound.PO_Number')}`, dataIndex: 'PONumber' },
            {
                title: `${this.props.t('RevertInbound.Invoice')}`, dataIndex: 'InvoiceNumber',
                render: (text: any, record: any, index: any) =>
                    <span >
                        <Link to={`${`/Orders/PODetailsInfo`}/${record.POHeaderID}/${record.TenantID}`
                    }>
                            <span><Tooltip placement="left" title="Edit">
                                {text}
                            </Tooltip>
                            </span>
                        </Link>
                    </span>
            },
            { title: `${this.props.t('RevertInbound.GRN_Number')}`, dataIndex: 'GRNNumber' },
            { title: `${this.props.t('RevertInbound.Updated_By')}`, dataIndex: 'GRNUpdatedBy' },
            { title: `${this.props.t('RevertInbound.GRN_Date')}`, dataIndex: 'GRNDate' },
            {
                title: `${this.props.t('RevertInbound.Revert_GRN')}`, dataIndex: '',
                render: (text: any, record: any, index: any) =>
                    <span ><Checkbox onChange={(event) => this.CheckGRNId(event, record)}></Checkbox></span>

            }
        ]
        this.handleOk = () => {
            setTimeout(() => {
                this.setState({
                    loading: false, visible: false,
                    GRNIDs: "",
                    GRNIDsArray: []
                });
            }, 3000);
        };
        this.handleCancel = () => {
            // 
            this.setState({
                visible: false,
                sticky_show: false,
                GRNIDs: "",
                GRNIDsArray: []
            });
        };
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            TenantDropdownData: [],
            StoreRefDropdownData: [],
        })
    }
    TenantAutoComplete = async (prefix: string) => {         
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantName: '' });
          }
          this.ClearDropdownData();
          let TenantDataEntityObject: any = {
            prefix: prefix,
            accountID: this.UserInfo.AccountID,
            userid: this.UserInfo.UserID,
            tenantID: this.UserInfo.TenantID
          }
          const res: any = await this.CommonAutoCompleteServicesObj.getTenantDropdown_Account_User_Tenant_Service(TenantDataEntityObject);
          var getData = JSON.parse(res.data.result);
          var tempData = [];
          if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
              tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
          }
          this.setState({ TenantDropdownData: tempData, sticky_show: false });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    RevertInboundNumbersAutoComplete = async (prefix: string) => {         
        if (prefix === "") {
            this.setState({ InboundID: 0, StoreRefNo: "" });
        }
        this.ClearDropdownData();
        var GetRevertStoreRefNo = {
            "storeRefNo":"",
            "accountID_New": this.UserInfo.AccountID,
            "tenantID": this.state.TenantID,
            "userID_New": this.UserInfo.UserID,
            "prefix":prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetRevertStoreRefNoService(GetRevertStoreRefNo);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].InboundID, value: getData[i].StoreRefNo })
            }
        }
        this.setState({ StoreRefDropdownData: tempData });
    }
    onSelectRevertInboundNumbers = (data: IKeyValueData[]) => {
        this.setState({ InboundID: data[0].key, StoreRefNo: data[0].value })
        this.ClearDropdownData();
    }
    async CheckGRNId(e: any, record: any) {         
        let ids = this.state.GRNIDsArray;
        if (e.target.checked) {
            ids.push(record.GRNUpdateID);
        }
        else {
            const index = ids.indexOf(record.GRNUpdateID);
            if (index > -1) {
                ids.splice(index, 1);
            }
        }
        this.setState({ GRNIDsArray: ids, sticky_show: false });
        var myVar = ids.join();
        this.setState({ GRNIDs: myVar, GRNIDsArray: ids, sticky_show: false })
    }
    ShowModalRevertGRN(record: any) {    
        this.setState({ InboundID: record.InboundID })     
        if (record.InboundStatus !== "GRN Updated" && record.InboundStatus !== "Partial GRN Updated" && record.InboundStatus !== "Cancelled") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('RevertInbound_StickyMsg.Partial_GRN_GRN_not_updated')}`);
            return false;
        }
        if (record.InboundID) {
            this.GRNUpdateDetailsEntityObject = {
                "inboundID": record.InboundID
            }
            RevertInboundStoreCreation.getGRNDetailsStore(this.GRNUpdateDetailsEntityObject);
            this.setState({
                visible: true,
                sticky_show: false,
                GRNIDs: "",
                GRNIDsArray: []
            })
            this.forceUpdate();
        }
        else {
            this.setState({
                visible: true,
                sticky_show: false,
                GRNIDs: "",
                GRNIDsArray: []
            })
        }

    }
    async RevertShipmmentExpected(record: any) {         
        this.RevertShipmmentExpectedEntityObject = {
            "vInboundTrackingID": record.InboundID,
            "userID": this.UserInfo.UserID,
            "refWHID": record.IB_RefWarehouse_DetailsID === null ? 0 : record.IB_RefWarehouse_DetailsID
        }
        const res: any = await this.RevertInboundServiceObj.RevertShipmmentExpectedService(this.RevertShipmmentExpectedEntityObject)
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            if (ID === -2) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('RevertInbound_StickyMsg.First_revert_shipment_received_details')}`);
            }
            else if (ID === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('RevertInbound_StickyMsg.Shipment_expected_details_successfully_reverted')}`);
                setTimeout(() => {
                    this.componentDidMount()
                },2000);                
            }
            else {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('RevertInbound_StickyMsg.Unexpected_error_occurred')}`);
            }            
        }
    }

    async RevertShipmmentReceived(record: any) {         
        this.RevertShipmmentReceivedEntityObject = {
            "vInboundTrackingID": record.InboundID,
            "userID": this.UserInfo.UserID,
            "accountID": this.UserInfo.AccountID,
            "tenantID": this.UserInfo.TenantID,
            "refWHID": record.IB_RefWarehouse_DetailsID === null ? 0 : record.IB_RefWarehouse_DetailsID,
        }
        
        const res: any = await this.RevertInboundServiceObj.RevertShipmmentReceivedService(this.RevertShipmmentReceivedEntityObject)
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            if (ID === -2) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('RevertInbound_StickyMsg.First_revert_verification_details')}`);
            }
            else if (ID === -1) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('RevertInbound_StickyMsg.Unable_to_Revert_Shipment_Received_Until_Revert_GRN_updated')}`);
            }
            else if (ID === 1) {
                this.stickyText(true, 'success', 'Success', ' Shipment received details successfully reverted ');
                setTimeout(()=> {
                    this.componentDidMount()
                },2000)
            }
            else {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('RevertInbound_StickyMsg.Unexpected_error_occurred')}`);
            }
        }
    }

    async RevertShipmmentClose(record: any) {
         
        this.RevertShipmmentCloseEntityObject = {
            "InboundId": record.InboundID,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        var delete_confirm = window.confirm(`${this.props.t('RevertInbound_StickyMsg.Delete_confirmation_msg')}`)
        if (delete_confirm === false) {
            this.componentDidMount()
            this.setState({ sticky_show: false })
        }
        else {
            const res: any = await this.RevertInboundServiceObj.RevertShipmmentCloseService(this.RevertShipmmentCloseEntityObject)
            if (res.status === 200) {
                var getData : any;
                getData = Number(res.data.result);
                if (getData === -1) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('RevertInbound_StickyMsg.Sorry_you_cannot_close_this_shipment_until_you_revert_to_Shipment_Initiated_status')}`);
                }
                else if (getData === -2) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('RevertInbound_StickyMsg.Unexpected_error_occurred')}`);
                }
                else if (getData === 1) {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('RevertInbound_StickyMsg.Shipment_Closed_successfully')}`);
                }                
                else {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('RevertInbound_StickyMsg.Unexpected_error_occurred')}`);
                }
                this.componentDidMount()
            }
        }
    }
    async RevertGRN() {
         
        if(this.state.GRNIDs.length === 0 ) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('RevertInbound_StickyMsg.Please_select_atleast_one_line_item_to_revert')}`);
            return false;
        }
        this.RevertGRNEntityObject = {
            "GRNHeaderIDs": this.state.GRNIDs,
            "UserID": this.UserInfo.UserID,
            "InboundID": this.state.InboundID
        }
        const res: any = await this.RevertInboundServiceObj.RevertGRNService(this.RevertGRNEntityObject)
        if (res.status === 200) {
            var getData = [];
            getData = res.data?.result;
            if (getData?.includes('Error')) {
                this.stickyText(true, 'error', 'Error', getData);
            }
            else if (getData?.toLowerCase()?.includes('successfully')) {
                this.stickyText(true, 'success', 'Success', getData);
                this.GetListBySearch()
            }
            else {
                this.stickyText(true, 'error', 'Error', getData);
            }
        }
        else {
            this.stickyText(true, 'error', 'Error', `${this.props.t('RevertInbound_StickyMsg.Unexpected_error_occurred')}`);
        }
        setTimeout(() => {
            this.handleCancel()
        }, 3000)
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
        this.RevertInboundEntityObject =
        {
            "StoreRefNo": this.state.StoreRefNo,
            "UserID": this.UserInfo.UserID,
            "TenantID": this.state.TenantID,
            "AccountID": this.UserInfo.AccountID,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        };
        RevertInboundStoreCreation.getRevertInboundStore(this.RevertInboundEntityObject);
    }
    async componentDidMount() {
        document.title = "FalconWMS - Revert Inbound"
        this.RevertInboundEntityObject =
        {
            "storeRefNo": this.state.StoreRefNo,
            "userID": this.UserInfo.UserID,
            "tenantID": this.state.TenantID,
            "accountID": this.UserInfo.AccountID
        };
        RevertInboundStoreCreation.getRevertInboundStore(this.RevertInboundEntityObject);
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value })
    }
    public render() {
        const { t } = this.props;
        const { RevertInboundData, GRNDetails } = RevertInboundStoreCreation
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
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            onValueSelect={this.onSelectTenant}
                                            defaultValue={this.state.TenantName}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key="TenantName"
                                            label={t('RevertInbound.Tenant')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.StoreRefDropdownData}
                                            onValueSelect={this.onSelectRevertInboundNumbers}
                                            defaultValue={this.state.StoreRefNo}
                                            AutocompleteOnChange={this.RevertInboundNumbersAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.StoreRefNo}
                                            label={t('RevertInbound.Store_Ref_No')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row " span={6}></Col>
                                <Col className="gutter-row  button-alignment" span={6}>
                                    <Button  onClick={() => this.GetListBySearch()}>{t('RevertInbound.Search')} <SearchOutlined /></Button>
                                </Col>
                            </Row>
                            <Row>
                                <Col span={24} className='Table_Scroll'>
                                        <Table
                                            rowKey="InboundID"
                                            columns={this.RevertInbound_columns}
                                            className="RevertInbound"
                                            dataSource={RevertInboundData}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 25,
                                                hideOnSinglePage: RevertInboundData !== undefined ? RevertInboundData?.length <= 25 ? true : false : true
                                            }}
                                        />
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
                <Modal
                    visible={this.state.visible}
                    title={t('RevertInbound.GRN_Details')}
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                >
                    <Row gutter={16}>
                        <Col span={24}>
                            <Table
                                rowKey="InboundID"
                                columns={this.GRNModalColumns}
                                dataSource={GRNDetails}
                                pagination={{
                                    pageSizeOptions: pageSizeOptions,
                                    showSizeChanger: true,
                                    defaultPageSize: 25,
                                    hideOnSinglePage: GRNDetails !== undefined ? GRNDetails?.length <= 25 ? true : false : true
                                }}
                            />
                        </Col>
                    </Row>
                    {
                        GRNDetails?.length ?
                            <Row gutter={16}>
                                <Col span={24} className="gutter-row  button-alignment">
                                    <Button style={{ 'textAlign': 'right' }} onClick={() => this.RevertGRN()}>
                                    {t('RevertInbound.Revert')}
                                    </Button>
                                </Col>
                            </Row>
                            : ""
                    }

                </Modal>
            </div>
        );
    }
}
export default withTranslation()(RevertInbound)