import { MouseEventHandler } from 'react';
import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Row, Col, Button, Table, Modal } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import React from 'react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { InboundDetailsStoreCreation } from './InboundDetailsStore.store';
import { InboundDetailsService } from './InboundDetailsService.service';
import StickyText from '../../../common/StickyText/StickyText';
import { IKeyValueData } from '../InboundSearch/InboundSearchUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';

function onChange(pagination: any, filters: any, sorter: any, extra: any) {
}
interface IInboundDetails {
    PODropdownData: IKeyValueData[],
    InvoiceDropdownData: IKeyValueData[],
    loading: boolean;
    visible: boolean;
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    POHeaderID: number,
    PONumber: string,
    SupplierInvoiceID: number,
    InvoiceNumber: string
    Remarks: string
    FetchGRNData: any
    MaterilaTransactionIDs: string
    GRNConfirmationShow: boolean
    GRNMessage: string
}
@observer
class GRNDetailsComponent extends React.Component<any, IInboundDetails>{
    InboundDetailsServiceobj: InboundDetailsService;
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    UserInfo: UserInfoEntity;
    InboundBasicData: any
    GRN_Details_Columns: any = [];
    GRN_Fetch_Details_Columns: any = [];
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    constructor(props: any) {
        super(props);
        this.InboundDetailsServiceobj = new InboundDetailsService();
        this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        const { GetInboundBasicData } = InboundDetailsStoreCreation
        this.InboundBasicData = GetInboundBasicData;
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            PODropdownData: [],
            InvoiceDropdownData: [],
            loading: false,
            visible: false,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            POHeaderID: 0,
            PONumber: '',
            SupplierInvoiceID: 0,
            InvoiceNumber: '',
            Remarks: '',
            FetchGRNData: [],
            MaterilaTransactionIDs: "",
            GRNConfirmationShow: false,
            GRNMessage: ''
        }
        this.GRN_Details_Columns = [
            { key: "1", title: `${this.props.t('InboundDetails.PO_Number')}`, dataIndex: 'PONumber' },
            { key: "2", title: `${this.props.t('InboundDetails.Invoice_Number')}`, dataIndex: 'InvoiceNumber' },
            { key: "3", title: `${this.props.t('InboundDetails.GRN_Number')}`, dataIndex: 'GRNNumber' },
            { key: "4", title: "SAP GRN No.", dataIndex: 'LOB_GRNnumber' },
            { key: "5", title: `${this.props.t('InboundDetails.Updated_By')}`, dataIndex: 'GRNUpdatedBy' },
            { key: "6", title: `${this.props.t('InboundDetails.GRN_Date')}`, dataIndex: 'GRNDate' },

        ]
        this.GRN_Fetch_Details_Columns = [
            { key: "1", title: `${this.props.t('InboundDetails.Rcvd_Dt')}`, dataIndex: 'ReceivedDate' },
            { key: "2", title: `${this.props.t('InboundDetails.PO_Number')}`, dataIndex: 'PONumber' },
            { key: "3", title: `${this.props.t('InboundDetails.Invoice_No')}`, dataIndex: 'InvoiceNumber' },
            {
                key: '4', title: <div>Material<div className="SKUDesc">{this.props.t('MaterialMasterList.Description')}</div></div>,
                dataIndex: 'MCode',
                render: (text: any, record: any, index: any) =>
                    <div>
                        <div style={{ width: 'max-content' }}>{text}</div>
                        <div className='SKUDesc'>{record.MDescription}</div>
                    </div>
            },
            { key: "6", title: `${this.props.t('InboundDetails.Received_Qty')}`, dataIndex: 'Quantity', align: 'right' }
        ]
        this.handleOk = () => {
            setTimeout(() => {
                this.setState({ loading: false, visible: false, sticky_show: false, FetchGRNData: [], });
            }, 3000);
        };
        this.handleCancel = () => {
            this.setState({
                visible: false,
                FetchGRNData: [],
                sticky_show: false
            });
        };
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            PODropdownData: [],
            InvoiceDropdownData: [],
        })
    }
    showModal = (record: any) => {
        if (record.CustomerID) {
            this.setState({
                ...record,
                visible: true,
                sticky_show: false,
                Remarks: ""
            })
        } else {
            this.setState({
                POHeaderID: 0,
                PONumber: '',
                SupplierInvoiceID: 0,
                InvoiceNumber: '',
                visible: true,
                sticky_show: false,
                Remarks: ""
            })
        }
    };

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
    PONumberForGRNAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ POHeaderID: 0, PONumber: '', SupplierInvoiceID: 0, InvoiceNumber: '' });
        }
        this.ClearDropdownData();
        let PONumberForGRNEntityObject = {
            InboundId: this.props.inbID,
            prefix: prefix
        }
        const res: any = await this.CommonAutocompleteServiceobj.getLoadPoNumberForGRN(PONumberForGRNEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].POHeaderID, value: getData[i].PONumber })
            }
        }
        this.setState({ PODropdownData: tempData });
    }
    onSelectPONumberForGRN = (data: IKeyValueData[]) => {
        this.setState({ POHeaderID: data[0].key, PONumber: data[0].value })
        this.ClearDropdownData();
    }
    InvoiceNumberForGRNAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ SupplierInvoiceID: 0, InvoiceNumber: '' });
        }
        this.ClearDropdownData();
        if (this.state.POHeaderID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('GRNDetailsComponent_StickyMsg.Please_Select_PO_Number')}`);
            return false;
        }
        let InvoiceNumberForGRNEntityObject = {
            InboundId: this.props.inbID,
            POHeaderID: this.state.POHeaderID,
            prefix: prefix
        }
        const res: any = await this.CommonAutocompleteServiceobj.getLoadPOInvoiceNumberForGRN(InvoiceNumberForGRNEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SupplierInvoiceID, value: getData[i].InvoiceNumber })
            }
        }
        this.setState({ InvoiceDropdownData: tempData });
    }
    onSelectInvoiceNumberForGRN = (data: IKeyValueData[]) => {
        this.setState({ SupplierInvoiceID: data[0].key, InvoiceNumber: data[0].value })
        this.ClearDropdownData();
    }
    FetchGRN = async () => {
        if (this.state.POHeaderID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('GRNDetailsComponent_StickyMsg.Please_Select_PO_Number')}`);
            return false;
        }
        if (this.state.SupplierInvoiceID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('GRNDetailsComponent_StickyMsg.Please_select_supplier_Invoice')}`);
            return false;
        }
        let FetchGRNEntityObject = {
            InboundId: this.props.inbID,
            POHeaderID: this.state.POHeaderID,
            SupplierInvoiceID: this.state.SupplierInvoiceID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        const res: any = await InboundDetailsStoreCreation.FetchGRNDetailsStore(FetchGRNEntityObject)
        if (res.status === 200) {
            var GetData = JSON.parse(res.data.result).Table;
            if (!GetData.length) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('GRNDetailsComponent_StickyMsg.NoPendNo_Pending_Data_to_Post_GRNingData')}`);
                setTimeout(() => {
                    this.setState({ sticky_show: false })
                }, 2000);
                return false;
            }
            else {
                let result = GetData.map((id: any) => id.MaterialTransactionID);
                let IDs = result.join();
                this.setState({ FetchGRNData: GetData, MaterilaTransactionIDs: IDs })
            }
        }
    }
    CreateGRN = async (data: any) => {
        if (this.state.Remarks === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('GRNDetailsComponent_StickyMsg.Please_Enter_Remarks')}`);
            return false;
        }
        const result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        let CraeteGRNEntityObject = {
            "poNumber": this.state.FetchGRNData[0].PONumber.toString(),
            "inboundID": this.props.inbID,
            "InvoiceNumber": this.state.FetchGRNData[0].InvoiceNumber,
            "PONumber": this.state.FetchGRNData[0].PONumber,
            "InboundType": this.state.FetchGRNData[0].POTypeID,
            "Remarks": this.state.Remarks,
            "flag": data === 0 ? 0 : 1
        }
        const res: any = await InboundDetailsStoreCreation.CreateGRNDetailsStore(CraeteGRNEntityObject)
        if (res.status === 200) {
            var GetData = JSON.parse(res.data.result);
            if (Number(res.data.responseCode) === -2) {
                if (Number(JSON.parse((GetData))) === 1) {
                    this.GRNConfirmMethod(res);
                }
                else {
                    this.stickyText(true, 'error', 'Error', 'Error from QAD');
                }
            }
            else if (Number(GetData) === -1) {
                this.setState({
                    GRNConfirmationShow: true,
                    GRNMessage: "This OBD is not recieved completely .Do you want to continue with short GRN?"
                })
            }
            else if (Number(GetData) === -3) {
                this.stickyText(true, 'error', 'Error', 'Connection error');
            }
            else {
                this.stickyText(true, 'error', 'Error', 'Error while creating GRN');
            }
        }
        else {

            this.stickyText(true, 'error', 'Error', 'Error While establishing connection with SAP');
        }
    }

    GRNConfirm = async (bool: any) => {
        if (bool) {
            this.CreateGRN(1)
        }
    }
    GRNConfirmMethod = async (res: any) => {
        let POSTGRNEntityObject = {
            "grNdetails": this.state.FetchGRNData,
            "inboundID": this.props.inbID,
            "poHeaderID": this.state.POHeaderID,
            "supplierInvoiceID": this.state.SupplierInvoiceID,
            "userID": this.UserInfo.UserID,
            "grnHeaderID": res?.data?.GRNHeaderID,
            "remarks": this.state.Remarks
        }
        const res1: any = await InboundDetailsStoreCreation.CreateGRNDetailsQADStore(POSTGRNEntityObject);
        var GetData1 = JSON.parse(res1?.data?.result);
        var ID = Number(GetData1)
        if (ID === 1) {
                let InboundBasicDataEntityObject: any = {
                    InboundId: this.props.inbID,
                    LoginAccountId: this.UserInfo.AccountID,
                    LoginUserId: this.UserInfo.UserID,
                    LoginTanentId: this.UserInfo.TenantID
                }
                InboundDetailsStoreCreation.getIbBasicDataStore(InboundBasicDataEntityObject);
            this.setState({ visible: false, FetchGRNData:[],InvoiceNumber:'',SupplierInvoiceID:0,PONumber:'',POHeaderID:0 })
                this.stickyText(true, 'success', 'Success', 'GRN created successfully');
                this.componentDidMount()
            }
        else {
            this.setState({ visible: false })
        }
    }

    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
    }
    componentDidMount() {
        let GRNEntityObject = {
            InboundId: this.props.inbID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        InboundDetailsStoreCreation.GetGRNDetailsStore(GRNEntityObject)
    }
    public render() {
        const { visible } = this.state;
        const { GRNDetails } = InboundDetailsStoreCreation;
        const { t } = this.props;
        return (
            <div>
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
                    {
                        this.state.GRNConfirmationShow ?
                            <DeleteConfirmationComponent
                                display={this.state.GRNConfirmationShow}
                                DeleteMessageTitle=""
                                DeleteMessage={this.state.GRNMessage}
                                sendData={this.GRNConfirm}
                            />
                            :
                            <></>
                    }
                </>
                <Row>
                    <Col className="gutter-row button-alignment" span={18}>
                    </Col>
                    <Col className="gutter-row button-alignment" span={6}>
                        <Button onClick={this.showModal}>{t('InboundDetails.Add_GRN')} <PlusOutlined /></Button>
                    </Col>
                </Row>
                {
                    GRNDetails.length !== 0 ?
                        <Row >
                            <Col className="gutter-row button-alignment" span={24}>
                                <Table
                                    rowKey="GRNUpdateID"
                                    columns={this.GRN_Details_Columns}
                                    dataSource={GRNDetails}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: GRNDetails !== undefined ? GRNDetails.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                        : null
                }
                <Modal
                    visible={visible}
                    title={t('InboundDetails.Add_GRN')}
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    className='HideFooterModal'
                    footer={[
                    ]}
                >
                    <Row gutter={16}>
                        <Col className="gutter-row" span={8} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.PODropdownData}
                                    onValueSelect={this.onSelectPONumberForGRN}
                                    AutocompleteOnChange={this.PONumberForGRNAutoComplete}
                                    defaultValue={this.state.PONumber}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.PONumber}
                                    label={t('InboundDetails.PO_Number')}
                                /><SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.InvoiceDropdownData}
                                    onValueSelect={this.onSelectInvoiceNumberForGRN}
                                    AutocompleteOnChange={this.InvoiceNumberForGRNAutoComplete}
                                    defaultValue={this.state.InvoiceNumber}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.InvoiceNumber}
                                    label={t('InboundDetails.Invoice_Number')}
                                /><SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row button-alignment" span={8} >
                            <Button key="Fetch" onClick={() => this.FetchGRN()} >{t('InboundDetails.Fetch')}</Button>
                        </Col>
                    </Row>
                    {
                        this.state.FetchGRNData.length ?
                            <>
                                <Table
                                    rowKey="GRNUpdateID"
                                    columns={this.GRN_Fetch_Details_Columns}
                                    dataSource={this.state.FetchGRNData}
                                    onChange={onChange}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 10,
                                        hideOnSinglePage: GRNDetails !== undefined ? GRNDetails.length <= 10 ? true : false : true
                                    }}
                                />
                                <Row>
                                    <Col className="gutter-row" span={16}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="Remarks"
                                                autoComplete='off'
                                                maxLength={200}
                                                value={this.state.Remarks}
                                                onChange={this.handleChange} />
                                            <label>{t('InboundDetails.Remarks')}</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row button-alignment" span={8} >
                                        <Button key="Create" onClick={() => this.CreateGRN(0)} >{t('InboundDetails.Create')} <PlusOutlined /></Button>
                                    </Col>
                                </Row>
                            </>
                            :
                            ""
                    }

                </Modal>
            </div>
        );
    }
}
export default withTranslation()(GRNDetailsComponent)