import React, { MouseEventHandler } from 'react';
import { Layout, Row, Col, Button, Table, Modal, Tooltip } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined, ClearOutlined, CloseOutlined, SaveOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import { Service } from '../../../common/axiosSetup';
import { OutboundDetailsService } from './OutboundDetailsService.service';
import { OutboundDetailsStoreCreation } from './OutboundDetailsStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
const { Content } = Layout;

export type LoadTPLActivityDetailsEntityObject = {
    TransactionTypeID: number,
    TransactionID: number,
    TenantID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,

}

export interface IKeyValueData {
    key: number,
    value: string
}
export interface ITPLActivityDetails {
    TariffSGDropdownData: IKeyValueData[],
    TariffDropdownData: IKeyValueData[],
    loading: boolean;
    visible: boolean;
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    ActivityRateTypeID: number,
    ActivityRateType: string,
    ActivityRateID: number,
    ActivityRateName: string,
    UoMQty: number
    Quantity: number
    T_TransactionID: number
    T_ActivityRateID: number
    T_Quantity: string
    TenantTransactionAccessorialCaptureID: number,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    TenantTransactionAccessorialCaptureIDs: number
}
interface Delete3plPLActivityDetailsEntityObject {
    TenantTransactionAccessorialCaptureIDs: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}


@observer
class TPLActivityDetails extends React.Component<any, ITPLActivityDetails>{
    Service: Service;
    OutboundDetailsServiceobj: OutboundDetailsService;
    columns: any = [];
    data: any = [];
    Pending_OBD_for_VLPD_Creation_Columns: any = [];
    TariffEntityObject: any = [];
    UpdateTPLActivityDetailEntityObject: any = [];
    InitiateOutboundDeliveryEntityObject: any = [];
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    OutboundData: any;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.OutboundDetailsServiceobj = new OutboundDetailsService();
        const { OutboundData } = OutboundDetailsStoreCreation
        this.OutboundData = OutboundData;
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TariffSGDropdownData: [],
            TariffDropdownData: [],
            loading: false,
            visible: false,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            ActivityRateTypeID: 0,
            ActivityRateType: '',
            ActivityRateID: 0,
            ActivityRateName: '',
            UoMQty: 0,
            T_TransactionID: 0,
            T_ActivityRateID: 0,
            T_Quantity: "",
            TenantTransactionAccessorialCaptureID: 0,
            Quantity: 0,
            DeleteMessage: '',
            DeleteMessageTitle: '',
            DeleteConfirmationShow: false,
            TenantTransactionAccessorialCaptureIDs: 0
        }
        this.Pending_OBD_for_VLPD_Creation_Columns = [
            { title: `${this.props.t('OutboundDetails.Tariff_Sub_Group')}`, dataIndex: 'ActivityRateType' },
            { title: `${this.props.t('OutboundDetails.Tariff')}`, dataIndex: 'ActivityRateName' },
            { title: `${this.props.t('OutboundDetails.UoM')}`, dataIndex: 'UOM' },
            { title: `${this.props.t('OutboundDetails.Unit_Cost_after_Discount')}`, dataIndex: 'UnitCostAfterDiscount', align: 'right' },
            { title: `${this.props.t('OutboundDetails.Quantity')}`, dataIndex: 'Quantity', align: 'right' },
            { title: `${this.props.t('OutboundDetails.Total_Cost_after_Discount')}`, dataIndex: 'TotalCostAfterDiscount', align: 'right' },
            { title: `${this.props.t('OutboundDetails.Description')}`, dataIndex: 'ActivityRateDescription' },
            {
                title: `${this.props.t('OutboundDetails.Edit')}`,
                dataIndex: 'Edit',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <span>
                        <Tooltip placement="left" title={this.props.t('OutboundDetails.Edit')}>
                            <EditOutlined onClick={(event) => this.showModal(record)} />

                        </Tooltip>
                    </span>
            },
            {
                title: `${this.props.t('OutboundDetails.Delete')}`,
                dataIndex: "",
                textAlign: "center",
                render: (text: any, record: any, index: any) => (
                    <span>
                        <Tooltip placement="left" title={this.props.t('OutboundDetails.Delete')}>
                            <DeleteOutlined onClick={() => this.DeleteCustomermodelShow(record)} />
                        </Tooltip>
                    </span>
                ),
            },
        ];
        this.handleOk = () => {
            setTimeout(() => {
                this.setState({ loading: false, visible: false });
            }, 3000);
        };
        this.handleCancel = () => {
            // 
            this.setState({
                visible: false
            });
        };
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            TariffSGDropdownData: [],
            TariffDropdownData: [],
        })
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


    showModal(record: any) {
         
        if (record.TenantTransactionAccessorialCaptureID) {
            this.setState({
                ...record,
                visible: true,
                sticky_show: false
            })
        }
        else {
            this.setState({
                TenantTransactionAccessorialCaptureID: 0,
                ActivityRateTypeID: 0,
                ActivityRateType: '',
                ActivityRateID: 0,
                ActivityRateName: '',
                Quantity: 0,
                visible: true,
                sticky_show: false
            })
        }
    }

    TariffSubGroupAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ ActivityRateTypeID: 0, ActivityRateType: '', sticky_show: false });
        }
        this.ClearDropdownData();
        this.TariffEntityObject = {
            // "WarehouseID": this.OutboundData.ReferedStores,
            "prefix": prefix,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        const res: any = await this.OutboundDetailsServiceobj.TariffSubGroupService(this.TariffEntityObject);
         
        var getData = JSON.parse(res.data.entityObject.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ActivityRateTypeID, value: getData[i].ActivityRateType })
            }
        }
        this.setState({ TariffSGDropdownData: tempData, sticky_show: false });
    }
    onSelectTariffSubGroup = (data: IKeyValueData[]) => {
        this.setState({ ActivityRateTypeID: data[0].key, ActivityRateType: data[0].value })
        this.ClearDropdownData();
    }

    TariffAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ ActivityRateID: 0, ActivityRateName: '', sticky_show: false });
        }
        this.ClearDropdownData();
         
        this.TariffEntityObject = {
            "WarehouseID": this.state.ActivityRateTypeID,
            "OutboundID": this.props.ObId,
            "prefix": prefix,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        const res: any = await this.OutboundDetailsServiceobj.Load3PLTariffService(this.TariffEntityObject);
         
        var getData = JSON.parse(res.data.entityObject.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('TPLActivityDetails_StickyMsg.No_Data_Found')}`);
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].ActivityRateID, value: getData[i].ActivityRateName })
                }
            }
        }
        this.setState({ TariffDropdownData: tempData, sticky_show: false });
    }
    onSelectTariff = (data: IKeyValueData[]) => {
        this.setState({ ActivityRateID: data[0].key, ActivityRateName: data[0].value })
        this.ClearDropdownData();
    }
    async componentDidMount() {
         
        let LoadTPLActivityDetailsEntityObject: LoadTPLActivityDetailsEntityObject = {
            TransactionTypeID: 2,
            TransactionID: this.props.ObId,
            TenantID: this.OutboundData[0].TenantID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        OutboundDetailsStoreCreation.LoadTPLActivityDetailStore(LoadTPLActivityDetailsEntityObject)
        this.InitiateOutboundDeliveryEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "OutboundID": Number(this.props.ObId),
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        var Getdata = await OutboundDetailsStoreCreation.getPageLoadOutboundDeliveryStore(this.InitiateOutboundDeliveryEntityObject)
        this.setState({ ...Getdata[0] });
    }

    async saveandupdateTPLDetails() {
        if (this.state.ActivityRateType === null || this.state.ActivityRateType === undefined || this.state.ActivityRateType === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TPLActivityDetails_StickyMsg.Please_select_Tarrif_sub_group')}`);
            return false;
        }
        if (this.state.ActivityRateName === null || this.state.ActivityRateName === undefined || this.state.ActivityRateName === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TPLActivityDetails_StickyMsg.Please_Select_Tariff')}`);
            return false;
        }
        if (this.state.Quantity === null || this.state.Quantity === undefined || this.state.Quantity === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TPLActivityDetails_StickyMsg.Please_enter_quantity')}`);
            return false;
        }
         
        this.UpdateTPLActivityDetailEntityObject = {
            "TenantTransactionAccessorialCaptureID": this.state.TenantTransactionAccessorialCaptureID,
            "ActivityRateID": this.state.ActivityRateID,
            "TransactionID": this.props.ObId,
            "TransactionTypeID": 2,
            "Quantity": this.state.Quantity,
            "CreatedBy": this.UserInfo.UserID,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        const res: any = await this.OutboundDetailsServiceobj.updateTPLActivityDetailService(this.UpdateTPLActivityDetailEntityObject);
         
        this.setState({ visible: false });
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.entityObject.result);
            //console.log(Number(getData[0].N))
            var ID = Number(getData[0].N)
            if (ID === 1) {
                this.stickyText(true, "success", "Success", `${this.props.t('TPLActivityDetails_StickyMsg.Successfully_Created')}`);
                this.componentDidMount();
                return false;
            }
            else if (ID === 2) {
                this.stickyText(true, "success", "Success", `${this.props.t('TPLActivityDetails_StickyMsg.Successfully_updated')}`);
                this.componentDidMount();
                return false;
            }
            else if (ID === -2) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('TPLActivityDetails_StickyMsg.Cannot_update_as_activity_tariff_is_not_within_the_configured_effective_dates')}`);
                this.componentDidMount();
                return false;
            }
            else if (ID === -3) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('TPLActivityDetails_StickyMsg.Activity_Tariff_already_added')}`);
                this.componentDidMount();
                return false;
            }
            else {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('TPLActivityDetails_StickyMsg.Error_occured')}`)
            }
            this.componentDidMount();
        }

    }
    async DeleteCustomermodelShow(record: any) {
         
        this.setState({
            TenantTransactionAccessorialCaptureIDs: record.TenantTransactionAccessorialCaptureID,
            DeleteConfirmationShow: true,
            DeleteMessage: `${this.props.t('OutboundDetails.Are_you_sure_you_want_to_delete')}`,
            sticky_show: false
        })
    }
    DeleteCustomermodel = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false, sticky_show: false })
         
        if (deleteconfirmation) {
            let Delete3plPLActivityDetailsEntityObject: Delete3plPLActivityDetailsEntityObject = {
                TenantTransactionAccessorialCaptureIDs: this.state.TenantTransactionAccessorialCaptureIDs,
                LoginAccountId: this.UserInfo.AccountID,
                LoginUserId: this.UserInfo.UserID,
                LoginTanentId: this.UserInfo.TenantID
            }
             
            const res: any = await this.OutboundDetailsServiceobj.Delete3plPLActivityDetailsService(Delete3plPLActivityDetailsEntityObject);
            var getData = JSON.parse(res.data.entityObject.result);
            if (getData[0].N === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('TPLActivityDetails_StickyMsg.Activity_Details_Deleted_Successfully')}`);
                this.componentDidMount();
            }
        }
    }
    Clear_popup = () => {
         
        // const file: any = document.querySelector('.file');
        // file.value = '';
        this.setState({
            ActivityRateTypeID: 0,
            ActivityRateType: '',
            ActivityRateID: 0,
            ActivityRateName: '',
            Quantity: 0,
            sticky_show: false,
        });
    };
    public handleChange = (e: any) => {
        const re = /^([.1-9][.0-9]*)$/;
        if (re.test(e.target.value)) {
            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
        }
    }


    public render() {
        const { visible } = this.state;
        const { t } = this.props;
        const { updateDeliveryDocumentLineItem } = OutboundDetailsStoreCreation;
        return (
            <div>
                <Content>
                    <div >
                        <>
                            {
                                this.state.DeleteConfirmationShow ?
                                    <DeleteConfirmationComponent
                                        display={this.state.DeleteConfirmationShow}
                                        DeleteMessageTitle={this.state.DeleteMessageTitle}
                                        DeleteMessage={this.state.DeleteMessage}
                                        sendData={this.DeleteCustomermodel}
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
                        <Row gutter={16}>
                            <Col className="gutter-row" span={18}>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="btn__align">
                                    <Button onClick={() => this.showModal(0)} >{t('OutboundDetails.Add')}  <PlusOutlined /></Button>
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col span={24}>
                                <Table
                                    rowKey="DelvDocNo"
                                    columns={this.Pending_OBD_for_VLPD_Creation_Columns}
                                    dataSource={updateDeliveryDocumentLineItem}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: updateDeliveryDocumentLineItem !== undefined ? updateDeliveryDocumentLineItem.length <= 25 ? true : false : true
                                    }}
                                />
                                {/* <Table rowKey="DelvDocNo" columns={this.Pending_OBD_for_VLPD_Creation_Columns} dataSource={updateDeliveryDocumentLineItem} onChange={onChange} pagination={{defaultPageSize: 10, hideOnSinglePage: true}}/> */}
                            </Col>
                        </Row>
                    </div>
                </Content>
                <Modal
                    visible={visible}
                    title={t('OutboundDetails.3PL_Activity_Details')}
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="back" onClick={this.handleCancel}>
                            {t('OutboundDetails.Close')}<CloseOutlined />
                        </Button>,
                        <Button key="Clear" onClick={this.Clear_popup} >
                            {t('OutboundDetails.Clear')} <ClearOutlined />
                        </Button>,
                        <Button key="Save" onClick={() => this.saveandupdateTPLDetails()}>
                            {t('OutboundDetails.Save')} <SaveOutlined />
                        </Button>
                    ]}
                >
                    <Row gutter={16}>
                        <Col className="gutter-row" span={8} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.TariffSGDropdownData}
                                    defaultValue={this.state.ActivityRateType}
                                    onValueSelect={this.onSelectTariffSubGroup}
                                    AutocompleteOnChange={this.TariffSubGroupAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.ActivityRateType}
                                    label={t('OutboundDetails.Tariff_Sub_Group')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.TariffDropdownData}
                                    defaultValue={this.state.ActivityRateName}
                                    onValueSelect={this.onSelectTariff}
                                    AutocompleteOnChange={this.TariffAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.ActivityRateName}
                                    label={t('OutboundDetails.Tariff')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8} >
                            <div className="divFlex">
                                <input type="text" required autoComplete="off"
                                    name="Quantity"
                                    maxLength={8}
                                    value={this.state.Quantity === 0 ? '' : this.state.Quantity}
                                    onChange={this.handleChange}
                                />
                                <label>{t('OutboundDetails.Qty_Per_UoM')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                </Modal>
            </div>
        )
    }
}
export default withTranslation()(TPLActivityDetails)