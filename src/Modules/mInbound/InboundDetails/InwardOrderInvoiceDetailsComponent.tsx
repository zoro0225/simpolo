import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Row, Col, Button, Table, Tooltip, Modal } from 'antd';
import { PlusOutlined, SearchOutlined,SaveOutlined, EditOutlined, CaretLeftOutlined,ClearOutlined,CloseOutlined } from '@ant-design/icons';
import { Service } from '../../../common/axiosSetup';
import React, { MouseEventHandler } from 'react';
import { InboundDetailsStoreCreation } from './InboundDetailsStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
import { InboundDetailsService } from './InboundDetailsService.service';
import { NavLink } from 'react-router-dom';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';

interface IKeyValueData {
    key: number,
    value: string
}
interface IInboundDetails {
    OrderNoDropdownData: IKeyValueData[],
    InvoiceNoDropdownData: IKeyValueData[],
    visible: boolean,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    POHeaderID: number,
    PONumber: string,
    SupplierInvoiceID: number,
    InvoiceNumber: string,
    Inbound_SupplierInvoiceID: number,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    InboundStatus: string
}
interface DeleteInwardOrderInvoiceDetailsEntityObject {
    Inbound_SupplierInvoiceID: number
}
@observer
class InwardOrderInvoiceDetailsComponent extends React.Component<any, IInboundDetails, DeleteInwardOrderInvoiceDetailsEntityObject>{
    columns: any = [];
    Service: Service;
    InboundDetailsServiceobj: InboundDetailsService;
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    InwardOrder_InvoiceDetails: any = [];
    InboundDetailsEntityObject: any = [];
    OrderNumberEntityObject: any = [];
    InvoiceNumberEntityObject: any = [];
    CheckConditionsWhenAddOrderEntityObject: any = [];
    SaveUpdateInwardOrderInvoiceDetail: any = [];
    data1: any = [];
    UserInfo: UserInfoEntity;
    //TotalCount:any = 1;
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    InboundBasicData: any;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.InboundDetailsServiceobj = new InboundDetailsService();
        this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        const { GetInboundBasicData } = InboundDetailsStoreCreation
        this.InboundBasicData = GetInboundBasicData;
        this.state = {
            OrderNoDropdownData: [],
            InvoiceNoDropdownData: [],
            visible: false,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            POHeaderID: 0,
            PONumber: '',
            SupplierInvoiceID: 0,
            InvoiceNumber: '',
            Inbound_SupplierInvoiceID: 0,
            DeleteMessage: '',
            DeleteMessageTitle: '',
            DeleteConfirmationShow: false,
            InboundStatus: ''
        }
        this.InwardOrder_InvoiceDetails = [
            {
                key: '1', title: `${this.props.t('InboundDetails.Order_Number')}`, dataIndex: 'PONumber',
                render: (text: any, record: any, index: any) => {
                    return (
                        <NavLink target='_blank' className="nav-link" exact to={`${'/Orders/PODetailsInfo/'}${record.POHeaderID}/${record.TenantID}`}>
                            <span ><CaretLeftOutlined />{text}</span>
                        </NavLink>
                    )
                }
            },
            { key: '2', title: `${this.props.t('InboundDetails.Invoice_Number')}`, dataIndex: 'InvoiceNumber'},
            {
                key: '3',
                title: "Inbound Created Date",
                dataIndex: 'PODate',
                render: (text: any, record: any, index: any) => {
                    return (
                        <span>  {(text === null || text === "" || text === " ") ? '' : DateFormatStoreCreation.DateFormat(text)}</span>
                    )
                }
            },
            { key: '5', title: `${this.props.t('InboundDetails.Order_Value')}`, dataIndex: 'POValue',align: "right",
            render: (text: any, record: any, index: any) => {
                return (
                    <span>  {( text === 0) ? '' :text }</span>
                )
            }
        },
            { key: '8', title: `${this.props.t('InboundDetails.Line_Item_Count')}`, dataIndex: 'LineItemsCount',align: "right" },
            
            // {
            //     title: `${this.props.t('InboundDetails.Action')}`,
            //     dataIndex: "Action",
            //     render: (text: any, record: any, index: any) =>
            //         <span>
            //             {
            //                  ((this.InboundBasicData.InboundStatus === "Shipment Closed"||this.InboundBasicData.InboundStatus === "Shipment Received")) ? null:
            //                     <>
            //                         <Tooltip placement="left" title={this.props.t('InboundDetails.Edit')}>
            //                             <EditOutlined onClick={(event) => this.showModal(record)} />
            //                         </Tooltip>
            //                     </>
            // }
                    
            //         </span>
            // },
        ];
        this.handleOk = () => {
            this.setState({
                visible: false, sticky_show: false
            })
        }
        this.handleCancel = () => {
            this.setState({ visible: false, sticky_show: false });
        }
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show:false, 
            OrderNoDropdownData: [],
            InvoiceNoDropdownData: [],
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
    OrderNumberAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ POHeaderID: 0, PONumber: '', SupplierInvoiceID: 0, InvoiceNumber: '' });
        }
        const result : any = await InboundDetailsStoreCreation.getInboundPageLoadStore()
        this.ClearDropdownData();
        this.OrderNumberEntityObject = {
            "prefix": prefix,
            "SupplierID": result[0].SupplierID,
            "TenantID": result[0].TenantID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getOrderNumbersService(this.OrderNumberEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].POHeaderID, value: getData[i].PONumber })
            }
        }
        this.setState({ OrderNoDropdownData: tempData, sticky_show: false });
    }
    onSelectOrderNumber = (data: IKeyValueData[]) => {
        this.setState({ POHeaderID: data[0].key, PONumber: data[0].value })
        this.ClearDropdownData();
    }

    InvoiceNumberAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ SupplierInvoiceID: 0, InvoiceNumber: '' });
        }
        this.ClearDropdownData();
        if (this.state.POHeaderID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InwardOrderInvoiceDetailsComponent_StickyMsg.Please_select_Order_Number')}`);
            return false;
        }
        const result : any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        this.InvoiceNumberEntityObject = {
            "prefix": prefix,
            "POHeaderID": this.state.POHeaderID,
            "SupplierID": result[0].SupplierID,
            "SupplierInvoiceID": 0
        }
        const res: any = await this.CommonAutocompleteServiceobj.getInvoiceNumbersService(this.InvoiceNumberEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('InwardOrderInvoiceDetailsComponent_StickyMsg.No_invoice_no_is_configured_to_this_PO')}`);
                return false;
            }
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SupplierInvoiceID, value: getData[i].InvoiceNumber })
            }
        }
        this.setState({ InvoiceNoDropdownData: tempData, sticky_show: false });
    }
    onSelectInvoiceNumber = (data: IKeyValueData[]) => {
        this.setState({ SupplierInvoiceID: data[0].key, InvoiceNumber: data[0].value })
        this.ClearDropdownData();
    }

    async SaveUpdateInwardOrderInvoiceDetails() {
        if (this.state.POHeaderID === null || this.state.POHeaderID === undefined || this.state.POHeaderID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InwardOrderInvoiceDetailsComponent_StickyMsg.Please_select_Order_Number')}`);
            return false;
        }
        if (this.state.SupplierInvoiceID === null || this.state.SupplierInvoiceID === undefined || this.state.SupplierInvoiceID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InwardOrderInvoiceDetailsComponent_StickyMsg.Please_Select_Invoice_Number')}`);
            return false;
        }
        this.SaveUpdateInwardOrderInvoiceDetail = {
            "Inbound_SupplierInvoiceID": this.state.Inbound_SupplierInvoiceID,
            "InboundID": this.props.inbID,
            "SupplierInvoiceID": this.state.SupplierInvoiceID,
            "userID": this.UserInfo.UserID,
            "POHeaderID": this.state.POHeaderID
        }
        const res: any = await this.InboundDetailsServiceobj.SaveUpdateInwardOrderInvoiceDetailsService(this.SaveUpdateInwardOrderInvoiceDetail);
        this.setState({ visible: false, sticky_show: false });
        
        if (res.status === 200) {
            var ID = JSON.parse(res.data.result);
            if (ID > 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('InwardOrderInvoiceDetailsComponent_StickyMsg.PO_added_successfully')}`);
                let InboundBasicDataEntityObject: any = {
                    InboundId: this.props.inbID,
                    LoginAccountId: this.UserInfo.AccountID,
                    LoginUserId: this.UserInfo.UserID,
                    LoginTanentId: this.UserInfo.TenantID
                }
                InboundDetailsStoreCreation.getIbBasicDataStore(InboundBasicDataEntityObject);
                setTimeout(() => {
                    this.props.Location.history.push(`${`/Inbound/InboundDetails`}/${this.props.inbID}`)
                    this.componentDidMount();
                }, 1000)
                return false;
            }
            else {
                if (ID === -1) {
                    this.stickyText(true, 'warning', 'Warning', 'This invoice is already updated');
                    return false;
                }
                else
                    this.stickyText(true, 'warning', 'Warning', 'Error while updating po/invoice details');
                return false;
            }
        }
    }
    
    async DeleteInwardOrderInvoiceDetailsShow(record: any) {
        this.setState({
            Inbound_SupplierInvoiceID: record.Inbound_SupplierInvoiceID,
            DeleteConfirmationShow: true,
            DeleteMessage: `${this.props.t('InboundDetails.Are_you_sure_you_want_to_delete')}`,
            sticky_show: false
        })
    }
    DeleteInwardOrderInvoiceDetails = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false, sticky_show: false })
        if (deleteconfirmation) {
            let DeleteInwardOrderInvoiceDetailsEntityObject: DeleteInwardOrderInvoiceDetailsEntityObject = {
                Inbound_SupplierInvoiceID: this.state.Inbound_SupplierInvoiceID,
            }
            const result : any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
            if (result[0].InboundStatusID === 2) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('InwardOrderInvoiceDetailsComponent_StickyMsg.Cannot_change_the_shipment_details_as_shipment_is_Expected')}`);
                return false;
            }
            if (result[0].InboundStatusID === 3) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('InwardOrderInvoiceDetailsComponent_StickyMsg.Cannot_change_the_shipment_details_as_shipment_is_Received')}`);
                return false;
            }
            if (result[0].InboundStatusID === 4) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('InwardOrderInvoiceDetailsComponent_StickyMsg.Cannot_change_the_shipment_details_as_shipment_is_Verified')}`);
                return false;
            }
            if (result[0].InboundStatusID === 6) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('InwardOrderInvoiceDetailsComponent_StickyMsg.Cannot_change_the_shipment_details_as_GRN_Updated')}`);
                return false;
            }
            else {
                const res: any = await this.InboundDetailsServiceobj.DeleteInwardOrderInvoiceDetailsService(DeleteInwardOrderInvoiceDetailsEntityObject);
                this.setState({ visible: false, sticky_show: false });
                if (res.status === 200) {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('InwardOrderInvoiceDetailsComponent_StickyMsg.Successfully_Deleted')}`);
                    this.componentDidMount();
                }
            }
        }
    }
    clearpop = () => {
        this.setState({
            POHeaderID: 0,
            PONumber: '',
            SupplierInvoiceID: 0,
            InvoiceNumber: '',
            visible: true,
            sticky_show: false
        })
    }
    componentDidMount = async() => {
        const res : any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        this.InboundDetailsEntityObject = {
            "InboundId": this.props.inbID,
            "TenantID": res[0].TenantID,
        }
        this.setState({
            sticky_show: false
        })
        InboundDetailsStoreCreation.getInwardOrderInvoiceDetailsStore(this.InboundDetailsEntityObject)
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }

    public render() {
        const { t } = this.props;
        const { InwardOrderInvoiceDetails } = InboundDetailsStoreCreation;
        const { InboundBasicData } = InboundDetailsStoreCreation
        return (
            <div>
                <>
                    {
                        this.state.DeleteConfirmationShow ?
                            <DeleteConfirmationComponent
                                display={this.state.DeleteConfirmationShow}
                                DeleteMessageTitle={this.state.DeleteMessageTitle}
                                DeleteMessage={this.state.DeleteMessage}
                                sendData={this.DeleteInwardOrderInvoiceDetails}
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
                    <Col className="gutter-row button-alignment" span={18}>
                    </Col>
                    <Col className="gutter-row button-alignment" span={6}>
                        {
                            InboundBasicData?.length ?  
                                InboundBasicData[0].InboundStatus === "Shipment Closed" ?
                                    null
                                    :
                                    <Button onClick={() => this.showModal(0)} >{t('InboundDetails.Add_Order_Invoice')}<PlusOutlined /></Button> 
                                    :
                                        <></>
                        }

                    </Col>
                </Row> */}
                <Row gutter={16}>
                    <Col span={24}>
                        <Table
                            rowKey="Invoice"
                            columns={this.InwardOrder_InvoiceDetails}
                            dataSource={InwardOrderInvoiceDetails}
                            pagination={{
                                pageSizeOptions: pageSizeOptions,
                                showSizeChanger: true,
                                defaultPageSize: 25,
                                hideOnSinglePage: InwardOrderInvoiceDetails !== undefined ? InwardOrderInvoiceDetails.length <= 25 ? true : false : true
                            }}
                        />
                    </Col>
                </Row>
                <Modal
                    title="Inward Order / Invoice Details"
                    visible={this.state.visible}
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="close" onClick={this.handleCancel}>
                            {t('InboundDetails.Close')} <CloseOutlined/>
                        </Button>,
                        <Button key="clear" onClick={this.clearpop} >
                            {t('InboundDetails.Clear')} <ClearOutlined/>
                        </Button>,
                        <Button key="ok" onClick={() => this.SaveUpdateInwardOrderInvoiceDetails()}>
                            {t('InboundDetails.Save')} <SaveOutlined/>
                        </Button>
                    ]}
                >
                    <Row gutter={16}>
                        <Col className="gutter-row" span={12}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.OrderNoDropdownData}
                                    onValueSelect={this.onSelectOrderNumber}
                                    AutocompleteOnChange={this.OrderNumberAutoComplete}
                                    defaultValue={this.state.PONumber}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.PONumber}
                                    label={t('InboundDetails.Order_Number')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={12}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.InvoiceNoDropdownData}
                                    onValueSelect={this.onSelectInvoiceNumber}
                                    AutocompleteOnChange={this.InvoiceNumberAutoComplete}
                                    defaultValue={this.state.InvoiceNumber}
                                    key={this.state.InvoiceNumber}
                                    PrefixMinLenght={0}
                                    label={t('InboundDetails.Invoice_Number')}
                                />
                                <span className="required-label"></span>
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                    </Row>
                </Modal>
            </div>
        );
    }
}

export default withTranslation()(InwardOrderInvoiceDetailsComponent)