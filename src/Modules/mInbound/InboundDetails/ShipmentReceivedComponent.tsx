import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Row, Col, Button, Table, Tooltip, Radio } from 'antd';
import { ClearOutlined, PlusOutlined, CalendarOutlined, FieldTimeOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import React from 'react';
import { InboundDetailsService } from './InboundDetailsService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { InboundDetailsStoreCreation } from './InboundDetailsStore.store';
import { IKeyValueData } from '../InboundSearch/InboundSearchUtils';
import StickyText from '../../../common/StickyText/StickyText';
import moment from 'moment';
import { NavLink } from 'react-router-dom';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { InboundBasicDataEntityObject } from './InboundDetailsUtils';
import { RTReportStoreCreation } from '../RTReport/RTReportStore.store';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';

interface IInboundDetails {
    UserID: number,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    dropdownData: any,
    WarehouseID: number,
    WHCode: string,
    ShipmentReceivedOn: string,
    Offloadtime: string,
    InboundID: number,
    RCOUNT: number,
    InboundStatusID: number,
    user: any,
    AccountID: number,
    Account: string,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    UserId1: number
    InboundTypeDropdownData: any,
    IsProdOrder: number
    IsQCUser: number
    IsStockAdjusted: number
    QCStatus: number
    InbTypeID: number
}
@observer
class ShipmentReceivedComponent extends React.Component<any, IInboundDetails> {
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    UserDetailsEntityObject: any = [];
    AccountDropdownEntityObject: any = [];
    columns: any = [];
    InboundDetailsServiceobj: InboundDetailsService;
    UserInfo: UserInfoEntity;
    InboundBasicData: any
    ShipmentReceivedDetailsEntityObject: any = [];
    ReceiveShipmentReceivedDetailsEntityObject: any = [];
    WarehouseEntityObject: any = [];
    DeleteUserEntityObject: any = [];
    userList_Columns: any = [];
    GetUserEntityObject: any = [];
    //TotalCount:any = 1;
    constructor(props: any) {
        super(props);
        this.InboundDetailsServiceobj = new InboundDetailsService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            dropdownData: [],
            WarehouseID: 0,
            WHCode: '',
            ShipmentReceivedOn: new Date().toISOString(),
            Offloadtime: '',
            InboundID: 0,
            RCOUNT: 0,
            InboundStatusID: 0,
            user: [],
            UserID: 0,
            AccountID: 0,
            Account: '',
            DeleteConfirmationShow: false,
            DeleteMessage: '',
            DeleteMessageTitle: '',
            UserId1: 0,
            InboundTypeDropdownData: [],
            IsProdOrder: 0,
            IsQCUser: 0,
            IsStockAdjusted: 0,
            QCStatus: 0,
            InbTypeID: 0
        }
        this.userList_Columns = [
            { title: `${this.props.t('InboundDetails.User')}`, dataIndex: 'name' },
            { title: `${this.props.t('InboundDetails.Assigned_On')}`, dataIndex: 'createdon' },
            {
                title: `${this.props.t("InboundDetails.Delete")}`,
                dataIndex: 'Action',
                render: (text: any, record: any, index: any) =>
                    <span>
                        <Tooltip placement="left" title={this.props.t('InboundDetails.Delete')}>
                            <DeleteOutlined onClick={(event) => this.DeleteUser(record)}
                            />
                        </Tooltip>
                    </span>
            }
        ]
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
    ClearReceiveShipmentReceiveDetails = async () => {
        this.setState({
            ShipmentReceivedOn: "",
            Offloadtime: "",
            sticky_show: false
        })
    }
    handleRadioButton = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value })
    }
    ReceiveShipmentReceiveDetails = async () => {
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentReceivedComponent_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.ShipmentReceivedOn === "") {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentReceivedComponent_StickyMsg.Please_Select_Shipment_Received_Date'));
            return false;
        }
        if (this.state.Offloadtime === "") {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentReceivedComponent_StickyMsg.Please_Select_Offload_Time'));
            return false;
        }
        const result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        this.ReceiveShipmentReceivedDetailsEntityObject = {
            "inboundID": this.props.inbID,
            "iB_RefWarehouse_DetailsID": this.state.WarehouseID,
            "userID": this.UserInfo.UserID,
            "shipmentReceivedOn": this.state.ShipmentReceivedOn,
            "offloadtime": this.state.Offloadtime,
            "inboundTracking_WarehouseID": this.state.WarehouseID === 0 ? result[0].ReferedStores : this.state.WarehouseID,
            "hasDiscrepancy": 0,
            "InbTypeID": this.state.InbTypeID
        }
        const res: any = await this.InboundDetailsServiceobj.SaveUpdateShipmentReceivedDetailsService(this.ReceiveShipmentReceivedDetailsEntityObject)
        var GetData = JSON.parse(res.data.result);
        if (GetData) {
            var ID = Number(GetData)
            if (ID === -1) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('ShipmentReceivedComponent_StickyMsg.This_shipment_is_already_received'));
                return false;
            }
            else if (ID === -2) {
                this.stickyText(true, 'warning', 'Warning', 'Please provide docking information');
                return false;
            }
            else if (ID > 0) {
                this.stickyText(true, 'success', 'Success', this.props.t('ShipmentReceivedComponent_StickyMsg.This_shipment_is_received_successfully'));
                setTimeout(async () => {
                    let InboundBasicDataEntityObject: InboundBasicDataEntityObject = {
                        InboundId: result[0].InboundID,
                        LoginAccountId: this.UserInfo.AccountID,
                        LoginUserId: this.UserInfo.UserID,
                        LoginTanentId: this.UserInfo.TenantID
                    }
                    await InboundDetailsStoreCreation.getIbBasicDataStore(InboundBasicDataEntityObject);
                    this.componentDidMount();
                }, 1000)
                return false;
            }
            else if (GetData[0].ErrorMessage === "Suggestions generated successfully.") {
                this.stickyText(true, 'success', 'Success', this.props.t('ShipmentReceivedComponent_StickyMsg.This_shipment_is_received_successfully'));
                setTimeout(async () => {
                    let InboundBasicDataEntityObject: InboundBasicDataEntityObject = {
                        InboundId: result[0].InboundID,
                        LoginAccountId: this.UserInfo.AccountID,
                        LoginUserId: this.UserInfo.UserID,
                        LoginTanentId: this.UserInfo.TenantID
                    }
                    await InboundDetailsStoreCreation.getIbBasicDataStore(InboundBasicDataEntityObject);
                    this.componentDidMount();
                }, 1000)
            }
            else if (GetData[0].ErrorMessage?.length) {
                this.stickyText(true, 'error', 'Error', GetData[0].ErrorMessage);
                setTimeout(() => {
                    this.componentDidMount();
                }, 1000)
            }
            else {
                this.stickyText(true, 'error', 'Error', this.props.t('ShipmentReceivedComponent_StickyMsg.Error_while_Creation'));
                return false;
            }
        }
    }
    BlockUnBlockStock = async () => {
        let BloackEntityObject = {
            "inboundID": this.props.inbID,
            "userID": this.UserInfo.UserID
        }
        const res: any = await this.InboundDetailsServiceobj.BlockUnBlockStockService(BloackEntityObject)
        var GetData = res.data.result;
        console.log(GetData);
        if (res.status === 200) {
            if (GetData.includes('Success')) {
                this.stickyText(true, 'success', 'Success', GetData);
            }
            else {
                this.stickyText(true, 'error', 'Error', GetData)
            }
            setTimeout(() => {
                this.componentDidMount()
            }, 2000)
        }
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }

    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
        })
    }


    async DeleteUser(record: any) {
        this.setState({
            UserId1: record.userid,
            DeleteConfirmationShow: true,
            sticky_show: false,
            DeleteMessage: this.props.t('ShipmentReceivedComponent_StickyMsg.Are_you_sure_Do_you_want_to_delete_User')
        })
    }
    DeleteUserCondition = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {
            let DeleteUserEntityObject = {
                UserId: this.state.UserId1,
                InboundId: this.props.inbID,
                flag: 2
            }
            const res: any = await this.InboundDetailsServiceobj.AddUserListService(DeleteUserEntityObject);
            if (res.status === 200) {
                var getData = JSON.parse(res.data.entityObject.result);
                if (getData[0].N === 2) {
                    this.stickyText(true, 'success', 'Success', this.props.t('ShipmentReceivedComponent_StickyMsg.Successfully_Deleted'));
                }
                this.componentDidMount();
            }
        }
    }

    async componentDidMount() {
        const result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        if (result[0]?.InboundID !== undefined) {
            InboundDetailsStoreCreation.getInboundPageLoadStore();
            this.ShipmentReceivedDetailsEntityObject = {
                "InboundID": result[0]?.InboundID,
                "UserID": this.UserInfo.UserID
            }
            let RTRCountEntityObject = {
                "inboundID": result[0]?.InboundID,
                "mCode": ''
            }
            var GetData = await InboundDetailsStoreCreation.ShipmentReceivedDetailsStore(this.ShipmentReceivedDetailsEntityObject);
            var GetData1 = await RTReportStoreCreation.getReceivingTallyReportStore(RTRCountEntityObject)
            this.setState({ ...GetData[0] });
            this.setState({
                WarehouseID: result[0]?.WarehouseID,
                WHCode: result[0]?.WHCode,
                InboundStatusID: result[0]?.InboundStatusID,
                RCOUNT: GetData1?.length
            });
        }
    }
    public render() {
        const { UserData } = InboundDetailsStoreCreation;
        return (
            <div>
                <>
                    {
                        this.state.DeleteConfirmationShow ?
                            <DeleteConfirmationComponent
                                display={this.state.DeleteConfirmationShow}
                                DeleteMessageTitle={this.state.DeleteMessageTitle}
                                DeleteMessage={this.state.DeleteMessage}
                                sendData={this.DeleteUserCondition}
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
                {this.state.IsQCUser !== 1 ?
                    <>
                        <Row>
                            <Col className="gutter-row" span={6}>
                            </Col>
                            <Col className="gutter-row" span={12}></Col>
                            <Col className="gutter-row button-alignment" span={6}>
                                <NavLink className="nav-link" target="_blank" exact to={`${`/Inbound/RTReport`}/${this.props.inbID}`}>
                                    {
                                        //InboundStatusID = 3 -- Shipment Received
                                        this.state.InboundStatusID >= 3 ?
                                            <span>{this.props.t('InboundDetails.RTR')}[ {this.state.RCOUNT} ]</span>
                                            : ""
                                    }
                                </NavLink>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={5}>
                                <div className="divFlex">
                                    <input type="text"
                                        name="WHCode"
                                        autoComplete="off"
                                        defaultValue={this.state.WHCode}
                                        disabled={true}
                                    />
                                    <label>{this.props.t('InboundDetails.Receiving_Warehouse')}</label>
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={5}>
                                <div className="divFlex">
                                    <input type="date"
                                        name="ShipmentReceivedOn"
                                        autoComplete="off"
                                        onChange={this.handleChange}
                                        disabled={true}
                                        value={this.state.ShipmentReceivedOn !== '' || this.state.ShipmentReceivedOn !== null ? moment(this.state.ShipmentReceivedOn).format("YYYY-MM-DD") : ''}
                                    />
                                    <label>{this.props.t('InboundDetails.Shipment_Received_Date')}</label>
                                    <CalendarOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={5}>
                                <div className="divFlex">
                                    <input type="time" required
                                        name="Offloadtime"
                                        autoComplete='off'
                                        value={this.state.Offloadtime?.split('.')[0]}
                                        onChange={this.handleChange}
                                    />
                                    <label>{this.props.t('InboundDetails.Offloading_Time')}</label>
                                    <FieldTimeOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={5}>
                            </Col>
                            <Col className="gutter-row button-alignment">
                                <Button onClick={() => this.ClearReceiveShipmentReceiveDetails()}>{this.props.t('InboundDetails.Clear')}<ClearOutlined /></Button>
                                <Button onClick={() => this.ReceiveShipmentReceiveDetails()}>{this.props.t('InboundDetails.Receive')}<PlusOutlined /></Button>
                            </Col>
                        </Row>
                        {
                            UserData.length !== 0 ?
                                <Row >
                                    <hr />
                                    <Col span={24}>
                                        <Table
                                            className="table-striped-rows"
                                            rowKey="UniqueID"
                                            columns={this.userList_Columns}
                                            dataSource={UserData}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 25,
                                                hideOnSinglePage: UserData !== undefined ? UserData.length <= 25 ? true : false : true
                                            }}
                                        />
                                    </Col>
                                </Row>
                                : ""
                        }
                    </> :
                    <Row gutter={16}>
                        <Col span={6}>
                            <Row gutter={16}>
                                <span className='Radio_Label'>QC Status </span>
                            </Row>
                            <Row gutter={16}>
                                <Radio.Group name='QCStatus' value={this.state.QCStatus} onChange={(e: any) => this.handleRadioButton(e)}>
                                    <Radio value={1}>Pass</Radio>
                                    <Radio value={2}>Fail</Radio>
                                </Radio.Group>
                            </Row>
                        </Col>
                        <Col span={6}>{this.state.QCStatus === 2 ?
                            <>
                                <Row gutter={16}>
                                    <span className='Radio_Label'>Is Stock Adjusted </span>
                                </Row>
                                <Row gutter={16}>
                                    <Radio.Group name='IsStockAdjusted' value={this.state.IsStockAdjusted} onChange={(e: any) => this.handleRadioButton(e)}>
                                        <Radio value={1}>Yes</Radio>
                                        <Radio value={2}>No</Radio>
                                    </Radio.Group>
                                </Row>
                            </>
                            : <></>}
                        </Col>
                        {this.state.IsStockAdjusted === 1 || this.state.QCStatus === 1 ?
                            <Col span={12} className="gutter-row button-alignment">
                                <Button onClick={this.BlockUnBlockStock}>Stock Unblock</Button>
                            </Col>
                            : <></>}
                    </Row>
                }
            </div>
        );
    }
}

export default withTranslation()(ShipmentReceivedComponent);