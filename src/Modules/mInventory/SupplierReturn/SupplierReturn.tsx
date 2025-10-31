import { Row, Col, Layout, Button, Table, Card } from 'antd';
import { SearchOutlined, EnterOutlined } from '@ant-design/icons';
import React from 'react';
import { IKeyValueData, ISupplierReturns } from './SupplierReturnUtils';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { SupplierReturnStoreCreation } from './SupplierReturnStore.store';
import { observer } from 'mobx-react';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';

const { Content } = Layout;
@observer
class SupplierReturn extends React.Component<any, ISupplierReturns>{
    data: any = [];
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    Service: Service;
    PONumberEntityObject: any = [];
    TenantDataEntityObject: any = [];
    WarehouseDropdownEntityObject: any = [];
    SupplierReturnEntityObject: any = [];
    TransferSupplierReturnEntityObject: any = [];
    ReturnInvoicesByPOEntityObject: any = [];
    DocksEntityObject: any = [];
    GetVehicleTypeDataEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TenantID: 0,
            TenantName: '',
            PONumber: '',
            POHeaderID: 0,
            WHDropDown: [],
            TenantDropDown: [],
            PONoDropDown: [],
            InvoiceDropDown: [],
            DockDropDown: [],
            VTypeDropDown: [],
            WarehouseID: 0,
            WHCode: '',
            SupplierInvoiceID: 0,
            InvoiceNumber: '',
            VehicleTypeID: 0,
            VehicleType: '',
            DockID: 0,
            DockNo: '',
            //
            selectedRowKeys: [],
            SelecteRowsValues: [],
            ReturnQtyArray: [],
            AvailableQty: 0,
            BatchNo: '',
            CartonCode: '',
            ExpDate: '',
            GRNHeaderID: 0,
            HasDiscrepancy: 0,
            IsKitParent: 0,
            KitPlannerID: 0,
            LineNumber: 0,
            Location: '',
            MCode: '',
            MRP: '',
            MaterialMasterID: 0,
            MaterialMaster_InvUoMID: 0,
            MfgDate: '',
            PendingReturnQty: 0,
            ProjectRefNo: '',
            ReturnQty: 0,
            SerialNo: '',
            StorageLocation: '',

            VehicleNo: '',
            DriverName: '',
            MobileNo: '',
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',

            TableData: [],
            columns: []
        }
    }
    setColumns = () => {
        this.setState({
            columns : [
                { title: `${this.props.t('SupplierReturns.Line_No')}`, dataIndex: 'LineNumber' },
                { title: `${this.props.t('SupplierReturns.SKU')}`, dataIndex: 'MCode' },
                { title: `${this.props.t('SupplierReturns.Batch_No')}`, dataIndex: 'BatchNo' },
                { title: `${this.props.t('SupplierReturns.Mfg_Date')}`, dataIndex: 'MfgDate', width: 110 },
                { title: `${this.props.t('SupplierReturns.Exp_Date')}`, dataIndex: 'ExpDate', width: 110 },
                { title: `${this.props.t('SupplierReturns.Serial_No')}`, dataIndex: 'SerialNo' },
                { title: `${this.props.t('SupplierReturns.Project_Ref_No')}`, dataIndex: 'ProjectRefNo' },
                { title: `${this.props.t('SupplierReturns.MRP')}`, dataIndex: 'MRP', align: 'right' },
                { title: `${this.props.t('SupplierReturns.Location')}`, dataIndex: 'Location' },
                { title: `${this.props.t('SupplierReturns.CartonCode')}`, dataIndex: 'CartonCode' },
                { title: `${this.props.t('SupplierReturns.Storage_Location')}`, dataIndex: 'StorageLocation' },
                { title: `${this.props.t('SupplierReturns.Available_Qty')}`, dataIndex: 'AvailableQty', align: 'right' },
                {
                    title: `${this.props.t('SupplierReturns.Return_Qty')}`,
                    dataIndex: 'ReturnQty',
                    render: (text: any, record: any) =>
                        <input type='text' className='table_input_text'
                            value={text === null || text === undefined || text === "0" ? '' : text}
                            onChange={(e) => { this.handleChangeQty(e, record) }} />
                }
            ]
        })
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropDown: [],
            TenantDropDown: [],
            PONoDropDown: [],
            InvoiceDropDown: [],
            DockDropDown: [],
            VTypeDropDown: [],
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
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseID: 0, WHCode: '', TenantID: 0, TenantName: '', POHeaderID: 0, InvoiceNumber: "" });
        }
        this.ClearDropdownData();
        this.WarehouseDropdownEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "UserID": this.UserInfo.UserID,
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetWHDropdown_UserDropdownService(this.WarehouseDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropDown: tempData });
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    TenantDataAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantName: '', POHeaderID: 0, PONumber: "", SupplierInvoiceID: 0, InvoiceNumber: "" });
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true,'warning', 'Warning', this.props.t('SupplierReturns_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        this.TenantDataEntityObject = {
            "prefix": prefix,
            "whid": this.state.WarehouseID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetTenantsDropdown_WarehouseService(this.TenantDataEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
            }
        }
        this.setState({ TenantDropDown: tempData, sticky_show: false });
    }
    onSelectTenantData = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    PONumberAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ POHeaderID: 0, PONumber: "", SupplierInvoiceID: 0, InvoiceNumber: "" });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturns_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        this.PONumberEntityObject = {
            "TenantID": this.state.TenantID,
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetPOHeaderListTenantService(this.PONumberEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].POHeaderID, value: getData[i].PONumber })
            }
        }
        this.setState({ PONoDropDown: tempData, sticky_show: false });
    }
    onSelectPONumber = (data: IKeyValueData[]) => {
        this.setState({ POHeaderID: data[0].key, PONumber: data[0].value })
        this.ClearDropdownData();
    }
    ReturnInvoicesByPOAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ SupplierInvoiceID: 0, InvoiceNumber: "" });
        }
        this.ClearDropdownData();
        if (this.state.POHeaderID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturns_StickyMsg.Please_Select_PO_Number'));
            return false;
        }
        this.ReturnInvoicesByPOEntityObject = {
            "POHeaderID": this.state.POHeaderID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetInvoiceListForPONumberService(this.ReturnInvoicesByPOEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SupplierInvoiceID, value: getData[i].InvoiceNumber })
            }
        }
        this.setState({ InvoiceDropDown: tempData, sticky_show: false });
    }
    onSelectReturnInvoicesByPO = (data: IKeyValueData[]) => {
        this.setState({ SupplierInvoiceID: data[0].key, InvoiceNumber: data[0].value })
        this.ClearDropdownData();
    }
    DocksAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ DockID: 0, DockNo: "" });
        }
        this.ClearDropdownData();
        this.DocksEntityObject = {
            "IsOutbound": 1,
            "Warehouseid": this.state.WarehouseID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetDocksService(this.DocksEntityObject);
        var getData = JSON.parse(res.data.result).Table; 
        if(getData.length===0){
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Dock_not_available')}`);
            return false;
        }
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].DockID, value: getData[i].DockNo })
            }
        }
        this.setState({ DockDropDown: tempData, sticky_show: false });
    }
    onSelectDocks = (data: IKeyValueData[]) => {
        this.setState({ DockID: data[0].key, DockNo: data[0].value })
        this.ClearDropdownData();
    }
    VehicleTypeDataAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ VehicleTypeID: 0, VehicleType: "" });
        }
        this.ClearDropdownData();
        this.GetVehicleTypeDataEntityObject = {}
        const res: any = await this.CommonAutoCompleteServicesObj.GetVehicleTypesService(this.GetVehicleTypeDataEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].VehicleTypeID, value: getData[i].VehicleType })
            }
        }
        this.setState({ VTypeDropDown: tempData, sticky_show: false });
    }
    onSelectVehicleTypeData = (data: IKeyValueData[]) => {
        this.setState({ VehicleTypeID: data[0].key, VehicleType: data[0].value })
        this.ClearDropdownData();
    }
    SupplierReturnOnCheck(e: any, record: any) {        
        let obj: any = [];
        obj = this.state.SelecteRowsValues;
        if (e.target.checked) {
            obj.push({
                "Line": record.LineNumber,
                "MCode": record.MCode,
                "MaterialMasterID": record.MaterialMasterID,
                "MfgDate": record.MfgDate,
                "ExpDate": record.ExpDate,
                "SerialNo": record.SerialNo,
                "MaterialMasterIDUomUID": record.MaterialMaster_InvUoMID,
                "BatchNo": record.BatchNo,
                "ProjectRefNo": record.ProjectRefNo,
                "MRP": record.MRP,
                "PickedQty": record.PendingReturnQty,
                "PendingReturnQty": record.PendingReturnQty,
                "ReturnQty": record.ReturnQty,
                "KitplannerID": record.KitplannerID === undefined ? null : record.KitplannerID,
                "Isselected": true,
                "IsKitParent": record.IsKitParent,
                "Location": record.Location,
                "CartonCode": record.CartonCode,
                "StorageLocation": record.StorageLocation,
                "GRNUpdateID": record.GRNHeaderID,
                "UniqueID":record.UniqueID
            })
        }
        else {
            var index = obj.findIndex((item: any) => item.Line === record.LineNumber);
            if (index > -1) {
                obj.splice(index, 1);
            }
        }
        this.setState({ SelecteRowsValues: obj, sticky_show: false });
        this.forceUpdate();
    }
    handleChangeQty(e: any, record: any) {
        var input = e.target.value.replace(/  +/g, ' ');
        var tempData:any = [...this.state.TableData]
        var index = tempData.findIndex((item: any) => item.LineNumber === record.LineNumber);
        const re = /^\d{0,5}(\.\d{0,2})?$/;  // /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
        if (e.target.value === "0") {
            tempData[index].ReturnQty = "0";
            this.setState({ ...this.state, ReturnQty: 0, TableData: tempData, sticky_show: false });
        }
        else if (e.target.value === "" || re.test(e.target.value)) {
            if (tempData[index].AvailableQty < Number(e.target.value)) {
                this.stickyText(true, 'warning', 'warning', "Quantity exceeded");
                return false
            }
            else {
                tempData[index].ReturnQty = input
                this.setState({ ...this.state, TableData: tempData, sticky_show: false });
            }
        }
        this.setColumns();
    }
    async TransferSupplierReturn() {
         
        if (!this.state.selectedRowKeys.length) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('SupplierReturns_StickyMsg.Please_select_at_least_one_Material'));
            return false;
        }        
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('SupplierReturns_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('SupplierReturns_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.POHeaderID === null || this.state.POHeaderID === undefined || this.state.POHeaderID === 0) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('SupplierReturns_StickyMsg.Please_Select_PO_Number'));
            return false;
        }
        if (this.state.SupplierInvoiceID === null || this.state.SupplierInvoiceID === undefined || this.state.SupplierInvoiceID === 0) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('SupplierReturns_StickyMsg.Please_select_supplier_Invoice'));
            return false;
        }                
        let Datalength = this.state.selectedRowKeys.length
        let tempJsonData = []
        for (let i = 0; i < Datalength; i++) {
            const index = this.state.TableData.findIndex((data: any) => data.LineNumber === this.state.selectedRowKeys[i])
            if (index > -1) {
                tempJsonData.push({                    
                    "line": this.state.TableData[index].LineNumber.toString(),
                    "mCode": this.state.TableData[index].MCode,
                    "materialMasterID": this.state.TableData[index].MaterialMasterID,
                    "mfgDate": this.state.TableData[index].MfgDate,
                    "expDate": this.state.TableData[index].ExpDate,
                    "serialNo": this.state.TableData[index].SerialNo,
                    "materialMasterIDUomUID": this.state.TableData[index].MaterialMaster_InvUoMID,
                    "batchNo": this.state.TableData[index].BatchNo,
                    "projectRefNo": this.state.TableData[index].ProjectRefNo,
                    "mrp": this.state.TableData[index].MRP,
                    "pickedQty": this.state.TableData[index].AvailableQty,
                    "pendingReturnQty": this.state.TableData[index].PendingReturnQty,
                    "returnQty": this.state.TableData[index].ReturnQty,
                    "kitplannerID": this.state.TableData[index].KitPlannerID,
                    "isselected": true,
                    "isKitParent": this.state.TableData[index].IsKitParent,
                    "location": this.state.TableData[index].Location,
                    "cartonCode": this.state.TableData[index].CartonCode,
                    "storageLocation": this.state.TableData[index].StorageLocation,
                    "grnUpdateID": this.state.TableData[index].GRNHeaderID,
                    "poLineNumber": this.state.TableData[index].POLineNumber               
                })
            }
        }
        let index = tempJsonData.findIndex((data: any) => data.returnQty === 0 || data.returnQty === '' || data.returnQty === '0')
        if (index > -1) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturns_StickyMsg.Please_enter_return_quantity_for_selected_row_s'));
            return false;
        }
        if (this.state.DockID === null || this.state.DockID === undefined || this.state.DockID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturns_StickyMsg.Please_select_Dock'));
            return false;
        }
        this.TransferSupplierReturnEntityObject =
        {
            "WareHouseID": this.state.WarehouseID,
            "POHeaderID": this.state.POHeaderID,
            "SupplierInvoiceID": this.state.SupplierInvoiceID,
            "DockID": this.state.DockID,
            "AccountID": this.UserInfo.AccountID,
            "TenantID": this.state.TenantID,
            "supplierRt": tempJsonData,            
            "userID": this.UserInfo.UserID,        
        };
        const res: any = await SupplierReturnStoreCreation.getTransferSupplierReturnStore(this.TransferSupplierReturnEntityObject);         
        if (res.status === 200) {
            var tempData = res.data.result;
            if (tempData) {
                this.stickyText(true, 'success', 'Success', tempData);
                this.GetListBySearch();
                this.setColumns();
            }
            else if (tempData[0].Error) {
                this.stickyText(true, 'error', 'Error', tempData[0].Error);
                this.GetListBySearch();
                this.setColumns();
            }
            setTimeout(() => {
                this.setState({
                    DockID: 0,
                    DockNo: "",
                    VehicleTypeID: 0,
                    VehicleType: "",
                    MobileNo: "",
                    DriverName: "",
                    VehicleNo: "",
                    selectedRowKeys: [],
                    SelecteRowsValues: [],
                    ReturnQty: 0,
                    TableData: [],
                    sticky_show:false
                })
                this.GetListBySearch();
                this.setColumns();
            },3000)            
        }
    }
    async GetListBySearch() {
         
        this.setState({ ReturnQtyArray: [], SelecteRowsValues: [] })
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('SupplierReturns_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('SupplierReturns_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.POHeaderID === null || this.state.POHeaderID === undefined || this.state.POHeaderID === 0) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('SupplierReturns_StickyMsg.Please_Select_PO_Number'));
            return false;
        }
        if (this.state.SupplierInvoiceID === null || this.state.SupplierInvoiceID === undefined || this.state.SupplierInvoiceID === 0) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('SupplierReturns_StickyMsg.Please_select_supplier_Invoice'));
            return false;
        }
        this.SupplierReturnEntityObject =
        {
            "poHeaderID": this.state.POHeaderID,
            "supplierInvoiceID": this.state.SupplierInvoiceID,
            "wareHouseID": this.state.WarehouseID
        };
        const Getdata: any = await SupplierReturnStoreCreation.getSupplierReturnStore(this.SupplierReturnEntityObject);
        if (Getdata.length === 0) {
            this.stickyText(true, 'warning', 'Warning',this.props.t('SupplierReturns_StickyMsg.No_Data_Found'));
        }
        else {
            this.setState({ TableData: Getdata })
            this.setColumns();
        }
    }
    onSelectChange = (selectedRowKeys: any) => {
        this.setState({ selectedRowKeys, sticky_show: false });
    };
    async componentDidMount() {
        document.title = "FalconWMS - Supplier Return";
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "MobileNo") {
            const re = /^[+0-9]*$/;
            if (input === "" || re.test(input)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else if (e.target.name === "DriverName") {
            const re = /^[A-Za-z ]+$/;
            if (input === "" || (re.test(input))) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else if (e.target.name === "VehicleNo") {
            const re = /^[A-Za-z0-9]+$/;
            if (input === "" || re.test(input)) {
                this.setState({ VehicleNo: input });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
        }
    }

    public render() {
        const { selectedRowKeys } = this.state;
        const rowSelection = { selectedRowKeys, onChange: this.onSelectChange };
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
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label={this.props.t('SupplierReturns.Warehouse')}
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
                                            AutocompleteOnChange={this.TenantDataAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantName}
                                            label={this.props.t('SupplierReturns.Tenant')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.PONoDropDown}
                                            onValueSelect={this.onSelectPONumber}
                                            defaultValue={this.state.PONumber}
                                            AutocompleteOnChange={this.PONumberAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.PONumber}
                                            label={this.props.t('SupplierReturns.PO_Number')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.InvoiceDropDown}
                                            onValueSelect={this.onSelectReturnInvoicesByPO}
                                            defaultValue={this.state.InvoiceNumber}
                                            AutocompleteOnChange={this.ReturnInvoicesByPOAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.InvoiceNumber}
                                            label={this.props.t('SupplierReturns.Invoice')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={21}></Col>
                                <Col className="button-alignment" span={3}>
                                    <Button  onClick={() => this.GetListBySearch()}>{this.props.t('SupplierReturns.Get_Details')}<SearchOutlined /></Button>
                                </Col>
                            </Row>
                            {
                                TableData.length !== 0 ?
                                    <>
                            <Row gutter={16}>
                                <Col span={24} className="Table_Scroll">
                                    <Table
                                        rowKey="LineNumber"
                                        columns={this.state.columns}
                                        dataSource={TableData}
                                        rowSelection={rowSelection}
                                        className="SOHeader_Table"
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: TableData !== undefined ? TableData.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.DockDropDown}
                                                        onValueSelect={this.onSelectDocks}
                                                        defaultValue={this.state.DockNo}
                                                        AutocompleteOnChange={this.DocksAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.DockNo}
                                                        label={this.props.t('SupplierReturns.Select_Dock')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={12}>

                                            </Col>
                                            <Col className="gutter-row button-alignment"  span={6}>
                                                <div className="divFlex">
                                                    <Button onClick={() => this.TransferSupplierReturn()}>{this.props.t('SupplierReturns.Return')} <EnterOutlined /></Button>
                                                </div>
                                            </Col>
                                        </Row>
                                        
                                    </>
                                    : null
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(SupplierReturn);