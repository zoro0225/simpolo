import { Layout, Table, Row, Col, Button, Modal } from 'antd';
import { PlusOutlined, SearchOutlined, CaretLeftOutlined, ClearOutlined, CloseOutlined, SaveOutlined } from '@ant-design/icons';
import React, { MouseEventHandler } from 'react';
import { Service } from '../../../common/axiosSetup';
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { OutboundDetailsStoreCreation } from './OutboundDetailsStore.store';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { OutboundDetailsService } from './OutboundDetailsService.service';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { NavLink } from 'react-router-dom';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
const { Content } = Layout;


export interface IKeyValueData {
    key: number,
    value: string
}
export interface IDeliveryDocumentLineItems {
    loading: boolean;
    visible: boolean;
    SONumberdropdownData: any,
    CustPONumberdropdownData: any,
    InvoiceNodropdownData: any,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    SOHeaderID: number,
    SONumber: string,
    CustomerPOID: number,
    CustPONumber: string,
    InvoiceNo: string,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
}
interface DeleteDeliveryDocumentLineItemsEntityObject {
    SOHeaderID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
@observer
class DeliveryDocumentLineItems extends React.Component<any, IDeliveryDocumentLineItems> {
    OutboundDetailsServiceobj: OutboundDetailsService;
    Service: Service;
    columns: any = [];
    data: any = [];
    DeliveryDocumentLineItem_Columns: any = [];
    DeliveryDocumentLineItemEntityObject: any = [];
    SONumbersEntityObject: any = [];
    CustomerPONumberEntityObject: any = [];
    InitiateOutboundDeliveryEntityObject: any = [];
    UpdateDeliveryDocumentItemEntityObject: any = [];
    UserInfo: UserInfoEntity;
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    OutboundData: any;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.OutboundDetailsServiceobj = new OutboundDetailsService();
        const { OutboundData } = OutboundDetailsStoreCreation
        this.OutboundData = OutboundData;
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            loading: false,
            visible: false,
            SONumberdropdownData: [],
            CustPONumberdropdownData: [],
            InvoiceNodropdownData: [],
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            SOHeaderID: 0,
            SONumber: '',
            CustomerPOID: 0,
            CustPONumber: '',
            InvoiceNo: '',
            DeleteMessage: '',
            DeleteMessageTitle: '',
            DeleteConfirmationShow: false,
        }
        this.DeliveryDocumentLineItem_Columns = [
            {
                key: '1', title: 'SO Number', dataIndex: 'SONumber',
                render: (text: any, record: any, index: any) => {
                    return (
                        <NavLink target='_blank' className="nav-link" exact to={`${'/Orders/SalesOrderInfo/'}${record.SOHeaderID}/${record.TenantID}`}>
                            <span ><CaretLeftOutlined />{text}</span>
                        </NavLink>
                    )
                }
            },
            // { title: 'SO Number', dataIndex: 'SONumber' },
            { title: `${this.props.t('OutboundDetails.Customer_PO')}`, dataIndex: 'CustPONumber' },
            { title: `${this.props.t('OutboundDetails.Invoice_No')}`, dataIndex: 'InvoiceNo' },
            {
                title: `${this.props.t('OutboundDetails.SO_Date')}`, dataIndex: 'SODate',
                render: (text: any, record: any, index: any) => {
                    return (
                        <span>  {DateFormatStoreCreation.DateFormat(text)}</span>
                    )
                }
            },
            { title: `${this.props.t('OutboundDetails.Customer_Name')}`, dataIndex: 'CustomerName' },
            { title: `${this.props.t('OutboundDetails.So_Currency')}`, dataIndex: 'Code',align:'right' },
            { title: `${this.props.t('OutboundDetails.Line_Item_Count')}`, dataIndex: 'LineItemsCount',align:'right' },
            // {
            //     title: 'Edit',
            //     dataIndex: '',
            //     key: 'x',
            //     render: (text: any, record: any, index: any) =>
            //         <span onClick={(event) => this.showModal(record)}><Tooltip placement="left" title="Edit">
            //             <EditOutlined />
            //         </Tooltip>
            //         </span>
            // },
            // {
            //     title: 'Delete',
            //     dataIndex: '',
            //     textAlign: 'center',
            //     render: (text: any, record: any, index: any) =>
            //         //DeliveryStatusID
            //         <span onClick={() => this.DeleteDeliveryDocumentLineItemsShow(record)}>
            //             <Tooltip placement="left" title="Delete">
            //                 <DeleteOutlined />
            //             </Tooltip>
            //         </span>
            // }
        ];
        this.handleOk = () => {
            setTimeout(() => { this.setState({ loading: false, visible: false }); }, 3000);
        };
        this.handleCancel = () => {
            this.setState({
                visible: false,
                SONumber: "",
                SOHeaderID: 0,
                CustomerPOID: 0,
                CustPONumber: "",
                InvoiceNo:"",
                sticky_show: false
            });
            this.ClearDropdownData()
        };
    }

    showModal = (record: any) => {
        if (record.SOHeaderID) {
            this.setState({
                ...record,
                visible: true,
                sticky_show: false
            })
        } else {
            this.setState({
                SONumber: "",
                CustPONumber: "",
                InvoiceNo: "",
                visible: true,
                sticky_show: false
            })
        }
    };

    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            SONumberdropdownData: [],
            CustPONumberdropdownData: [],
            InvoiceNodropdownData: []
        })
    }

    SONumbersAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ SOHeaderID: 0, SONumber: '', CustomerPOID: 0, CustPONumber: '', InvoiceNo: '', SONumberdropdownData: [], sticky_show: false });
        }
        this.SONumbersEntityObject = {
            "Prefix": prefix,
            "TenantID": this.OutboundData[0].TenantID,
            "CustomerID": this.OutboundData[0].CustomerID
        }
        const res: any = await this.OutboundDetailsServiceobj.getSONumbersService(this.SONumbersEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SOHeaderID, value: getData[i].SONumber })
            }
        }
        this.setState({ SONumberdropdownData: tempData });
    }
    onSelectSONumbers = (data: IKeyValueData[]) => {
        this.setState({ SOHeaderID: data[0].key, SONumber: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }

    CustomersPOAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ CustomerPOID: 0, CustPONumber: '', InvoiceNo: '', CustPONumberdropdownData: [], sticky_show: false });
        }
        this.CustomerPONumberEntityObject = {
            "SOHeaderID": this.state.SOHeaderID,
            "InvoiceNo": "",
            "Prefix": prefix,
        }
        const res: any = await this.OutboundDetailsServiceobj.getCustomerPONumberService(this.CustomerPONumberEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'error', 'Error', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.No_Customers_PO_Are_Mapped_To_SO')}`);
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].CustomerPOID, value: getData[i].CustPONumber })
                }
                this.setState({ CustPONumberdropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectCustomers = (data: IKeyValueData[]) => {
        this.setState({ CustomerPOID: data[0].key, CustPONumber: data[0].value })
        this.ClearDropdownData();
    }
    InvoiceNumberAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ InvoiceNo: '', InvoiceNodropdownData: [], sticky_show: false });
        }
        this.CustomerPONumberEntityObject = {
            "CustomerPOID": this.state.CustomerPOID,
            "InvoiceNo": "",
            "Prefix": prefix
        }
        const res: any = await this.OutboundDetailsServiceobj.getInvoiceNumberService(this.CustomerPONumberEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'error', 'Error', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.No_Invoice_Number_Are_Mapped_To_SO')}`);
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ value: getData[i].InvoiceNo })
                }
                this.setState({ InvoiceNodropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectInvoiceNumber = (data: IKeyValueData[]) => {
        this.setState({ InvoiceNo: data[0].value })
        this.ClearDropdownData();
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
    async UpdateDeliveryDocumentLineItems() {
        if (this.state.SONumber === undefined || this.state.SONumber === null || this.state.SONumber === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Please_Select_SO_Number')}`);
            return false;
        }
        if (this.state.CustPONumber === undefined || this.state.CustPONumber === null || this.state.CustPONumber === '') {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Please_Select_Customer_PO')}`);
            return false;
        }
        if (this.state.InvoiceNo === undefined || this.state.InvoiceNo === null || this.state.InvoiceNo === '') {
            this.stickyText(true, 'warning', 'Warning',`${this.props.t('DeliveryDocumentLineItems_StickyMsg.Please_Select_Invoice_Number')}`);
            return false;
        }
        this.UpdateDeliveryDocumentItemEntityObject = {
            "OutboundID": this.props.ObId,
            "SONumber": this.state.SONumber,
            "CustomerPONumber": this.state.CustPONumber,
            "InvoiceNumber": this.state.InvoiceNo,
            "TenantId": this.OutboundData[0].TenantID,
            "UserId": this.UserInfo.UserID,
            "AccountId": this.UserInfo.AccountID,
            "CustomerPOID":this.state.CustomerPOID
        }
        const res: any = await this.OutboundDetailsServiceobj.UpdateDeliveryDocumentLineItemsService(this.UpdateDeliveryDocumentItemEntityObject)
        var getData = JSON.parse(res.data.result);
        if (getData === 1) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Successfully_Created')}`);
            setTimeout(() => {
                this.componentDidMount();
                this.setState({ visible: false })
            },2000)
        }
        else if (getData === 2) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Successfully_Updated')}`);
            setTimeout(() => {
                this.componentDidMount();
                this.setState({ visible: false })
            }, 2000)
        }
        else if (getData === -1) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.SO_Number_does_not_exist')}`);
            return false;
        }
        else if (getData === -2) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Error_while_updating')}`);
            return false;
        }
        else if (getData === -3) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.No_SO_line_item_is_configured_to_this_customer_Po')}`);
            return false;
        }
        else if (getData === -4) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Customer_PO_Number_does_not_exist')}`);
            return false;
        }
        else if (getData === -5) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Invoice_Number_already_exists')}`);
            return false;
        }
        else if (getData === -6) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Duplicate_Invoice_number')}`);
            return false;
        }

    }
    async DeleteDeliveryDocumentLineItemsShow(record: any) {
         
        this.setState({
            SOHeaderID: record.SOHeaderID,
            DeleteConfirmationShow: true,
            DeleteMessage: `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Are_you_sure_you_want_to_delete')}`
        })
    }
    DeleteDeliveryDocumentLineItems = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {
            let DeleteDeliveryDocumentLineItemsEntityObject: DeleteDeliveryDocumentLineItemsEntityObject = {
                SOHeaderID: this.state.SOHeaderID,
                LoginAccountId: this.UserInfo.AccountID,
                LoginUserId: this.UserInfo.UserID,
                LoginTanentId: this.UserInfo.TenantID
            }
            const res: any = await this.OutboundDetailsServiceobj.DeleteDeliveryDocumentLineItemsService(DeleteDeliveryDocumentLineItemsEntityObject)
            var getData = JSON.parse(res.data.entityObject.result);
            if (getData[0].N === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Successfully_Deleted')}`);
                this.componentDidMount();
            }
            else {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Canot_Delete_Store_Id_Already_Mapped')}`);
            }
        }
    }

    async componentDidMount() {
        this.DeliveryDocumentLineItemEntityObject = {
            "outboundID": this.props.ObId
        }
        OutboundDetailsStoreCreation.getDeliveryDocumentLineItemsStore(this.DeliveryDocumentLineItemEntityObject)
        this.InitiateOutboundDeliveryEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "OutboundID": Number(this.props.ObId)
        }
        var GetData = await OutboundDetailsStoreCreation.getPageLoadOutboundDeliveryStore(this.InitiateOutboundDeliveryEntityObject)
        this.setState({ ...GetData[0] });
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }

    public render() {
        const { DeliveryDocumentLineItem } = OutboundDetailsStoreCreation;
        const { t } = this.props;
        const { visible } = this.state;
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
                                        sendData={this.DeleteDeliveryDocumentLineItems}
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
                        {/* <Row gutter={16}>
                            <Col className="gutter-row" span={18}>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="btn__align">
                                    <Button onClick={this.showModal}>Add Sales Order <PlusOutlined /></Button>
                                </div>
                            </Col>
                        </Row> */}
                        <Row gutter={16}>
                            <Col span={24}>
                                <Table
                                    rowKey="DelvDocNo"
                                    columns={this.DeliveryDocumentLineItem_Columns}
                                    dataSource={DeliveryDocumentLineItem}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: DeliveryDocumentLineItem !== undefined ? DeliveryDocumentLineItem.length <= 25 ? true : false : true
                                    }}
                                />
                                {/* <Table rowKey="DelvDocNo" columns={this.DeliveryDocumentLineItem_Columns} dataSource={DeliveryDocumentLineItem} onChange={onChange} pagination={{defaultPageSize: 10, hideOnSinglePage: true}} /> */}
                            </Col>
                        </Row>
                    </div>
                </Content>
                <Modal
                    visible={visible}
                    title={t('OutboundDetails.Delivery_Document_Line_Items')}
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="back" onClick={this.handleCancel}>
                            {t('OutboundDetails.Close')}<CloseOutlined />
                        </Button>,
                        <Button key="Clear" onClick={this.handleOk}>
                            {t('OutboundDetails.Clear')} <ClearOutlined />
                        </Button>,
                        <Button key="Save" onClick={() => this.UpdateDeliveryDocumentLineItems()}>
                            {t('OutboundDetails.Save')} <SaveOutlined />
                        </Button>
                    ]}
                >
                    <Row gutter={16}>
                        <Col className="gutter-row" span={8} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.SONumberdropdownData}
                                    onValueSelect={this.onSelectSONumbers}
                                    defaultValue={this.state.SONumber}
                                    AutocompleteOnChange={this.SONumbersAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.SONumber}
                                    label={t('OutboundDetails.SO_Number')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.CustPONumberdropdownData}
                                    onValueSelect={this.onSelectCustomers}
                                    defaultValue={this.state.CustPONumber}
                                    AutocompleteOnChange={this.CustomersPOAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.CustPONumber}
                                    label={t('OutboundDetails.Customer_PO')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.InvoiceNodropdownData}
                                    onValueSelect={this.onSelectInvoiceNumber}
                                    defaultValue={this.state.InvoiceNo}
                                    AutocompleteOnChange={this.InvoiceNumberAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.InvoiceNo}
                                    label={t('OutboundDetails.Invoice_No')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                </Modal>
            </div>
        )
    }
}

export default withTranslation()(DeliveryDocumentLineItems)