import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Row, Col, Button, Table, Tooltip, Modal } from 'antd';
import { SaveOutlined, EditOutlined, ClearOutlined, CloseOutlined } from '@ant-design/icons';
import { Service } from '../../../common/axiosSetup';
import React, { MouseEventHandler } from 'react';
import { InboundDetailsStoreCreation } from './InboundDetailsStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { InboundDetailsService } from './InboundDetailsService.service';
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
    InboundStatus: string,
    InvQty: number,
    SLOC: string,
    SLOCID: number,
    POQuantity:number
}
interface DeleteInwardOrderInvoiceDetailsEntityObject {
    Inbound_SupplierInvoiceID: number
}
@observer
class ASNDataComponent extends React.Component<any, IInboundDetails, DeleteInwardOrderInvoiceDetailsEntityObject>{
    columns: any = [];
    Service: Service;
    InboundDetailsServiceobj: InboundDetailsService;
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    ASN_DataDetails: any = [];
    InboundDetailsEntityObject: any = [];
    InvoiceNumberEntityObject: any = [];
    CheckConditionsWhenAddOrderEntityObject: any = [];
    SaveUpdateInwardOrderInvoiceDetail: any = [];
    data1: any = [];
    UserInfo: UserInfoEntity;
    //TotalCount:any = 1;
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
            InboundStatus: '',
            InvQty: 0,
            SLOC: "",
            SLOCID: 0,
            POQuantity:0
        }
        this.ASN_DataDetails = [
            {
                key: '1', title: `${this.props.t('InboundDetails.PO_No')}`, dataIndex: 'PONumber',
            },
            { key: '2', title: `${this.props.t('InboundDetails.Invoice_Number')}`, dataIndex: 'InvoiceNumber' },
            {
                key: '3', title: `${this.props.t('InboundDetails.Line_no')}`, dataIndex: 'LineNumber',
            },
            {
                key: '5', title: `${this.props.t('InboundDetails.SKU')}`, dataIndex: 'MCode',
                render: (text: any) => <span className='Nowrap'>{ text }</span>
            },
            { key: '8', title: `${this.props.t('InboundDetails.Description')}`, dataIndex: 'MDescription' },
            { key: '17', title: `Batch No.`, dataIndex: 'BatchNo' },
            { key: '18', title: `Grade`, dataIndex: 'Grade' },
            {
                key: '5', title: `${this.props.t('InboundDetails.PO_Qty')}`, dataIndex: 'POQuantity', align: "right",
            },
            { key: '8', title: `${this.props.t('InboundDetails.Inv_Qty')}`, dataIndex: 'InvoiceQuantity', align: "right" },
            {
                key: '5', title: `${this.props.t('InboundDetails.Received_Qty')}`, dataIndex: 'ReceivedQuantity', align: "right",

            },
            // { key: '8', title: `${this.props.t('InboundDetails.Shortage_Qty')}`, dataIndex: 'ShortageQuantity', align: "right" },
            // { key: '5', title: `${this.props.t('InboundDetails.Excess_Qty')}`, dataIndex: 'ExcessQuantity', align: "right" },
            // { key: '8', title: `${this.props.t('InboundDetails.SLOC')}`, dataIndex: 'Code' }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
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
    SLOCAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ SLOC:'',SLOCID:0 });
        }
        const result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore()
        this.ClearDropdownData();
        let SLOCEntityObject = {
            "prefix": prefix
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetSLOCDropDownService(SLOCEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].Id, value: getData[i].Code })
            }
        }
        this.setState({ OrderNoDropdownData: tempData, sticky_show: false });
    }
    onSelectSLOC = (data: IKeyValueData[]) => {
        this.setState({ SLOCID: data[0].key, SLOC: data[0].value })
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
        const result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        this.InvoiceNumberEntityObject = {
            "prefix": prefix,
            "POHeaderID": this.state.POHeaderID,
            "SupplierID": result[0].SupplierID,
            "SupplierInvoiceID": 0
        }
        const res: any = await this.CommonAutocompleteServiceobj.getInvoiceNumbersService(this.InvoiceNumberEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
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
            const result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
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
                if (res.status === 200) {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('InwardOrderInvoiceDetailsComponent_StickyMsg.Successfully_Deleted')}`);
                    this.componentDidMount();
                }
            }
        }
    }
    componentDidMount = async () => {
        const res: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        this.InboundDetailsEntityObject = {
            "inboundID": this.props.inbID,
        }
        let InboundBasicDataEntityObject: any = {
            InboundId: this.props.inbID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        InboundDetailsStoreCreation.getIbBasicDataStore(InboundBasicDataEntityObject);
        this.setState({
            sticky_show: false
        })
        InboundDetailsStoreCreation.getASNDataDetailsStore(this.InboundDetailsEntityObject)
    }

    public handleChange = (e: any) => {
        var value = e.target.value.replace(/  +/g, ' ');
        if (e.target.name === 'InvQty') {
            const re = /^\d{0,5}(\.\d{0,2})?$/;
            if (e.target.value === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: value, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: value, sticky_show: false })
        }
    }

    PreventNegative = (e: any) => {
        if (e.key === "-") {
            e.preventDefault();
            return false;
        }
    }

    public render() {
        const { t } = this.props;
        const { ASNData } = InboundDetailsStoreCreation;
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
                <Row gutter={16}>
                    <Col span={24}>
                        <Table
                            rowKey="Invoice"
                            columns={this.ASN_DataDetails}
                            dataSource={ASNData}
                            pagination={{
                                style: { zIndex: 999 },
                                pageSizeOptions: pageSizeOptions,
                                showSizeChanger: true,
                                defaultPageSize: 25,
                                hideOnSinglePage: ASNData !== undefined ? ASNData.length <= 25 ? true : false : true
                            }}
                        />
                    </Col>
                </Row>
            </div>
        );
    }
}

export default withTranslation()(ASNDataComponent)