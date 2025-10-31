import React from 'react';
import { Row, Col, Layout, Button, Table, Checkbox, Card } from 'antd';
import { SearchOutlined, EnterOutlined } from '@ant-design/icons';
import { ICustomerReturns, IKeyValueData } from './CustomerReturnsUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { observer } from 'mobx-react';
import { CustomerReturnsStoreCreation } from './CustomerReturnsStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { CustomerReturnsService } from './CustomerReturnsService.service';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { AesEncryption } from '../../../common/EncryptionDecryption/EncDec';
const { Content } = Layout;

@observer
class CustomerReturns extends React.Component<any, ICustomerReturns>{
    columns: any = [];
    CustomerReturnsServiceobj: CustomerReturnsService;
    WarehouseDropdownEntityObject: any = [];
    OBDNumberEntityObject: any = [];
    TenantDataEntityObject: any = [];
    CustomerReturnsEntityObject: any = [];
    GetTransferCustomerReturnsEntityObject: any = [];
    TransferCustomerReturnsEntityObject: any = [];
    ReturnInvoicesByOBDEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.CustomerReturnsServiceobj = new CustomerReturnsService();

        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TenantID: 0,
            TenantName: '',
            OBDNumber: '',
            OutboundID: 0,
            WarehouseID: 0,
            WHCode: '',
            CustomerPOID: 0,
            InvoiceNo: '',
            SelecteRowsValues: [],
            ReturnQtyArray: [],

            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            WHDropDown: [],
            TenantDropDown: [],
            OBDNoDropDown: [],
            InvoiceDropDown: [],


            TableData : []
        }
        this.columns = [
            {
                title: `${this.props.t('CustomerReturns.Select')}`,
                dataIndex: '',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <span >
                        <Checkbox onChange={(event) => this.CustomerReturnOnCheck(event, record)}></Checkbox>
                    </span>
            },
            { title: `${this.props.t('CustomerReturns.Line_No')}`, dataIndex: 'LineNumber' },
            { title: `${this.props.t('CustomerReturns.SKU')}`, dataIndex: 'MCode' },
            { title: `${this.props.t('CustomerReturns.Batch_No')}`, dataIndex: 'BatchNo' },
            { title: `${this.props.t('CustomerReturns.Mfg_Date')}`, dataIndex: 'MfgDate',width: 110 },
            { title: `${this.props.t('CustomerReturns.Exp_Date')}`, dataIndex: 'ExpDate',width: 110 },
            { title: `${this.props.t('CustomerReturns.Serial_No')}`, dataIndex: 'SerialNo' },
            { title: `${this.props.t('CustomerReturns.Project_Ref_No')}`, dataIndex: 'ProjectRefNo' },
            { title: `${this.props.t('CustomerReturns.MRP')}`, dataIndex: 'MRP', align: 'right' },
            { title: `${this.props.t('CustomerReturns.Picked_Qty')}`, dataIndex: 'PickedQuantity', align: 'right' },
            { title: `${this.props.t('CustomerReturns.Pending_Return_Qty')}`, dataIndex: 'Remaining', align: 'right' },
            {
                title: `${this.props.t('CustomerReturns.Return_To_Qty')}`,
                dataIndex: '',
                render: (text: any, record: any) =>
                    <input type='text' min="0" className='table_input_text'
                    value={record.ReturnQty === null || record.ReturnQty === undefined ? '' : record.ReturnQty}
                    onChange={(e) => { this.handleChangeQty(e, record) }} />
            }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropDown: [],
            TenantDropDown: [],
            OBDNoDropDown: [],
            InvoiceDropDown: [],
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
    // WarehouseAutoComplete = async (prefix: string) => {
    //     this.ClearDropdownData();
    //     if(prefix===''){
    //         this.setState({
    //             WarehouseID: 0, WHCode: '', TenantID: 0, TenantName: '', OutboundID: 0, OBDNumber: ''
    //         })
    //     }
    //     this.WarehouseDropdownEntityObject = {
    //         "AccountID": this.UserInfo.AccountID,
    //         "UserID": this.UserInfo.UserID,
    //         "prefix": prefix
    //     }
    //     const res: any = await this.OrderAutoCompleteServiceobj.getWarehouseDropdownService(this.WarehouseDropdownEntityObject);
    //     var getData = JSON.parse(res.data.entityObject.result);
    //     var tempData = [];
    //     if (res.status === 200) {
    //         for (var i = 0; i < getData.length; i++) {
    //             tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
    //         }
    //     }
    //     this.setState({ WHDropDown: tempData });
    // }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    // TenantDataAutoComplete = async (prefix: string) => {
    //     if(prefix===''){
    //         this.setState({
    //            TenantID: 0, TenantName: '', OutboundID: 0, OBDNumber: ''
    //         })
    //     }
    //     this.ClearDropdownData();
    //     if (this.state.WarehouseID === 0) {
    //         this.stickyText(true, 'error', 'Error',this.props.t('CustomerReturns_StickyMsg.Please_Select_Warehouse'));
    //         return false;
    //     }
    //     this.TenantDataEntityObject = {
    //         "prefix": prefix,
    //         "WarehouseID": this.state.WarehouseID
    //     }
    //     const res: any = await this.OrderAutoCompleteServiceobj.getTenantDropdownService(this.TenantDataEntityObject);
    //     // 
    //     var getData = JSON.parse(res.data.entityObject.result);
    //     var tempData = [];
    //     if (res.status === 200) {
    //         for (var i = 0; i < getData.length; i++) {
    //             tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
    //         }
    //     }
    //     this.setState({ TenantDropDown: tempData });
    // }
    onSelectTenantData = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    // OBDNumberAutoComplete = async (prefix: string) => {
    //     if(prefix===''){
    //         this.setState({
    //              OutboundID: 0, OBDNumber: '',CustomerPOID:0,InvoiceNo:''
    //         })
    //     }
    //     this.ClearDropdownData();
    //     this.OBDNumberEntityObject = {
    //         "TenantID": this.state.TenantID,
    //         "Prefix": prefix,

    //     }
    //     const res: any = await this.OrderAutoCompleteServiceobj.getOBDNumberService(this.OBDNumberEntityObject);
         
    //     var getData = JSON.parse(res.data.entityObject.result);
    //     var tempData = [];
    //     if (res.status === 200) {
    //         for (var i = 0; i < getData.length; i++) {
    //             tempData.push({ key: getData[i].OutboundID, value: getData[i].OBDNumber })
    //         }
    //     }
    //     this.setState({ OBDNoDropDown: tempData, sticky_show: false });
    // }
    onSelectOBDNumber = (data: IKeyValueData[]) => {
        //console.log(data)
        this.setState({ OutboundID: data[0].key, OBDNumber: data[0].value, sticky_show: false })
    }

    // ReturnInvoicesByOBDAutoComplete = async (prefix: string) => {
    //     this.ClearDropdownData();
    //     this.ReturnInvoicesByOBDEntityObject = {
    //         "OutboundID": this.state.OutboundID,
    //         "prefix": prefix
    //     }
    //     const res: any = await this.OrderAutoCompleteServiceobj.GetReturnInvoicesByOBDService(this.ReturnInvoicesByOBDEntityObject);
         
    //     var getData = JSON.parse(res.data.entityObject.result);
         
    //     var tempData = [];
    //     if (res.status === 200) {
    //         if (getData.length) {
    //         for (var i = 0; i < getData.length; i++) {
    //             tempData.push({ key: getData[i].CustomerPOID, value: getData[i].InvoiceNo })
    //         }
    //     }
    //     else {
    //         this.stickyText(true, 'warning', 'Warning',this.props.t('CustomerReturns_StickyMsg.No_Data_Found'));
    //         return false;
    //     }
    // }
    //     this.setState({ InvoiceDropDown: tempData });
    // }
    onSelectReturnInvoicesByOBD = (data: IKeyValueData[]) => {
        this.setState({ CustomerPOID: data[0].key, InvoiceNo: data[0].value })
        this.ClearDropdownData();
    }

    handleChangeQty(e: any, record: any) {
         
        var tempData = Object.assign([], this.state.TableData)
        let index = tempData.findIndex((data: any) => data.UniqueID === record.UniqueID)
        var ReturnQty = tempData[index].ReturnQty;

        var length = this.state.SelecteRowsValues.length
        var tempData1 = Object.assign([], this.state.SelecteRowsValues)
        let index1 = tempData1.findIndex((data: any) => data.UniqueID === record.UniqueID)

        const rex = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/; // /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
        if (e.target.value === "0") {
            tempData[index].ReturnQty = "0";
            this.setState({ ...this.state, TableData: tempData,  sticky_show: false });
            if(index1 > -1 && length) {
                tempData1[index1].ReturnQty = "0";
                this.setState({ SelecteRowsValues:tempData1 });
            }
        }
        else if (e.target.value === "" || rex.test(e.target.value)) {
            if(tempData[index].Remaining < Number(e.target.value)) {
                tempData[index].ReturnQty = ReturnQty;
                this.setState({ ...this.state, TableData: tempData});
                if(index1 > -1 && length) {
                    tempData1[index1].ReturnQty = ReturnQty;
                    this.setState({ SelecteRowsValues:tempData1 });
                }
                this.stickyText(true, 'warning', 'warning', "Quantity exceeded");
            }
            else {
                tempData[index].ReturnQty =  e.target.value;
                this.setState({ ...this.state, TableData: tempData, sticky_show: false});
                if(index1 > -1 && length) {
                    tempData1[index1].ReturnQty = Number(e.target.value);
                    this.setState({ SelecteRowsValues:tempData1 });
                }
            }
        }
    }
    PreventNagatives = (e: any) => {
         
        if (e.code === 'Minus') {
            e.preventDefault();
        }
    }
    CustomerReturnOnCheck(e: any, record: any) {
         
        let obj: any = [];
        obj = this.state.SelecteRowsValues;
        
        if (e.target.checked) {
            obj.push({
                "Line": record.LineNumber,
                "MCode": record.MCode,
                "MaterialMasterID": record.MaterialMasterID,
                "MaterialMasterIDUomUID": record.MaterialMaster_IUoMID,
                "BatchNo": record.BatchNo,
                "MfgDate": record.MfgDate,
                "ExpDate": record.ExpDate,
                "SerialNo": record.SerialNo,
                "ProjectRefNo": record.ProjectRefNo,
                "MRP": record.MRP,
                "PickedQty": record.PickedQuantity,
                "PendingReturnQty": record.Remaining,
                "ReturnQty": record.ReturnQty,
                "UniqueID": record.UniqueID
            })
        }
        else {
            var index = obj.findIndex((item: any) => item.UniqueID === record.UniqueID);
            if (index > -1) {
                obj.splice(index, 1);
            }
        }
        this.setState({ SelecteRowsValues: obj, sticky_show: false });
        this.forceUpdate();
    }
    TransferCustomerReturn = async () => {
         
        if (!this.state.SelecteRowsValues.length) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('CustomerReturns_StickyMsg.Please_Select_atleast_one_SKU'));
            return false;
        }
         
        var obj: any = this.state.SelecteRowsValues;

        let index = obj.findIndex((data: any) => data.ReturnQty === 0 || data.ReturnQty === '' || data.ReturnQty === '0')

        if(index > -1) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('CustomerReturns_StickyMsg.Please_Enter_More_Than_Zero'));
            return false;
        }

        // encryption
        var encryptedText = AesEncryption.encrypt(obj);
        
        this.TransferCustomerReturnsEntityObject =
        {
            "INBOUNDNUMBER": "",
            "PONumber": "",
            "InvoiceNumber": "",
            "TenantID": this.state.TenantID,
            "WareHouseID": this.state.WarehouseID,
            "OutboundID": this.state.OutboundID,
            "UserID": this.UserInfo.UserID,
            "AccountID": this.UserInfo.AccountID,
            "DataJson": encryptedText,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        //return false;
        const res: any = await this.CustomerReturnsServiceobj.getTransferCustomerReturnsService(this.TransferCustomerReturnsEntityObject);
        if (res.status === 200) {
            var tempData = JSON.parse(res.data.entityObject.result);
            if (tempData[0].N) {
                this.stickyText(true, 'success', 'Success',this.props.t('CustomerReturns_StickyMsg.Successfully_returned_the_materials_with_OBD_number'));
            }
            setTimeout(() => {
                this.GetListBySearch();
            }, 2000)
        }
    }
    async GetListBySearch() {
        this.setState({ SelecteRowsValues: [], ReturnQtyArray: [], sticky_show: false })
        if (this.state.WarehouseID === 0 || this.state.WarehouseID === undefined || this.state.WarehouseID === null) {
            this.stickyText(true, 'warning', 'Warning' ,this.props.t('CustomerReturns_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === 0 || this.state.TenantID === undefined || this.state.TenantID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CustomerReturns_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.OutboundID === 0 || this.state.OutboundID === undefined || this.state.OutboundID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CustomerReturns_StickyMsg.Please_select_Outbound_Number'));
            return false;
        }
        this.CustomerReturnsEntityObject =
        {
            "OutboundID": this.state.OutboundID,
            "Outbound_CustomerPOID": 371,// this.state.CustomerPOID,
            "WarehouseID": this.state.WarehouseID,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        };
        const GetData: any = await CustomerReturnsStoreCreation.getCustomerReturnsStore(this.CustomerReturnsEntityObject);
        if (GetData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CustomerReturns_StickyMsg.No_Data_Found'));
        }
        else {
            this.setState({ TableData:GetData  })
        }
    }
    async componentDidMount () {
        document.title = "FalconWMS - Customer Return";
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    public render() {
        const { TableData } = this.state;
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
                                            options={this.state.WHDropDown}
                                            onValueSelect={this.onSelectWarehouse}
                                            defaultValue={this.state.WHCode}
                                            // AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label={this.props.t('CustomerReturns.Warehouse')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropDown}
                                            onValueSelect={this.onSelectTenantData}
                                            defaultValue={this.state.TenantName}
                                            // AutocompleteOnChange={this.TenantDataAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantName}
                                            label={this.props.t('CustomerReturns.Tenant')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.OBDNoDropDown}
                                            onValueSelect={this.onSelectOBDNumber}
                                            defaultValue={this.state.OBDNumber}
                                            // AutocompleteOnChange={this.OBDNumberAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.OBDNumber}
                                            label={this.props.t('CustomerReturns.OBD_Numbers')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.InvoiceDropDown}
                                            onValueSelect={this.onSelectReturnInvoicesByOBD}
                                            defaultValue={this.state.InvoiceNo}
                                            // AutocompleteOnChange={this.ReturnInvoicesByOBDAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.InvoiceNo}
                                            label={this.props.t('CustomerReturns.Invoice')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={21}></Col>
                                <Col className="button-alignment" span={3}>
                                    <Button  onClick={() => this.GetListBySearch()}>{this.props.t('CustomerReturns.Search')} <SearchOutlined /></Button>
                                </Col>
                            </Row>
                            {TableData.length <= 0 ? <></> :
                                <>
                            <Row>
                                <Col span={24} className="SO_Table_Scroll">
                                    <Table
                                        rowKey="UniqueID"
                                        //className="Table_Scroll table-striped-rows"
                                        columns={this.columns}
                                        className="SOHeader_Table" 
                                        dataSource={TableData}
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: TableData !== undefined ? TableData.length <= 25 ? true : false : true
                                        }}
                                    />
                                    {/* <Table columns={this.columns} dataSource={CustomerReturnsList} onChange={onChange} className="Table_Scroll" pagination={{defaultPageSize: 10, hideOnSinglePage: true}} /> */}
                                </Col>
                            </Row>
                            {
                                TableData.length ?
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={18}>
                                        </Col>
                                        <Col className="gutter-row button-alignment" span={6}>
                                            <div className="divFlex">
                                                <Button onClick={() => this.TransferCustomerReturn()}>{this.props.t('CustomerReturns.Return')} <EnterOutlined /></Button>
                                            </div>
                                        </Col>
                                    </Row>
                                    :
                                    null
                            }
                            </>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(CustomerReturns);