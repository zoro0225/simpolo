import React from 'react';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { Layout, Row, Col, Button, Select, Tooltip, Modal, Checkbox, Pagination, Card, Table, Empty } from 'antd';
import { PrinterOutlined, SearchOutlined } from '@ant-design/icons';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import {
    IDetailsProps,
    IKeyValueData,
    PalletDropdownEntityObject,
    WarehouseDropdownEntityObject,
    TenantDropdownEntityObject,
    MaterialDropdownEntityObject,
    MaterialTypeDropdownEntityObject,
    LocationDropdownEntityObject
} from '../CurrentStock/CurrentStockReportUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { withTranslation } from 'react-i18next';
import { CurrentStockReportService } from '../CurrentStock/CurrentStockReportService.service';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { CurrentStockReportStoreCreation } from '../CurrentStock/CurrentStockReportStore.store';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';

const { Content } = Layout;
const { Option } = Select;

class MovementStock extends React.Component<any, IDetailsProps> {
    UserInfo: UserInfoEntity;
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    CurrentStockReportServiceobj: CurrentStockReportService;
    NoofColumns: any;
    constructor(props: any) {
        super(props);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.CurrentStockReportServiceobj = new CurrentStockReportService();
        this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
        this.state = {
            dropdownData: [],
            WHdropdownData: [],
            TNdropdowndownData: [],
            SKUdropdownData: [],
            MTdropdownData: [],
            LCTNdropdownData: [],
            KITdropdownData: [],
            INDRYdropdownData: [],
            PLTdropdownData: [],
            SRCTdropdownData: [],
            WarehouseID: 0,
            WHCode: '',
            Item1: 0,
            UserId: this.UserInfo.UserID,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCode: '',
            MTypeID: 0,
            MTypeDesc: '',
            AccountID: 0,
            LocationID: 0,
            Location: '',
            KitCode: '',
            KitPlannerID: 0,
            IndustryID: 0,
            IndustryName: "",
            CartonID: 0,
            CartonCode: "",
            ID: 0,
            SearchType: "",
            TenantBarcodeTypeID: 0,
            BatchNo: '',
            OEMPartNo: '',
            Data: '',
            SearchText: '',
            LB: "",
            show: false,
            visible: false,
            PrintVisible: false,
            print: 0,
            AllColumnOptions: [],
            SelectedColumnOptions: [],
            SetColumnOptions: [],
            PageSize: 25,
            PageIndex: 1,
            PageSize1: 25,
            PageIndex1: 1,
            TotalCount: 0,
            TotalCount1: 0,
            PrintArray: [],
            P_Part: "",
            P_Tenant: "",
            P_TenantID: 0,
            P_PrintQty: 0,
            P_MaterialMasterID: 0,
            LTypeID: 0,
            SelectLType: "Select Lable",
            LTypeID_Value: "",
            TenantShow: true,
            DropdownList: [],
            DropdownListData: [],
            DropdownListDataTemp: [],
            DropdownListDefaultValue: [],
            UpdateExtendedAttributesArray: [],
            CurrentStckData: [],
            CurrentStockDataKeys: [],
            CurrentStckData1: [],
            CurrentStockDataKeys1: [],
            SKUModal: false,
            selectedRowKeys: [],
            isActive: null,
            LabelTypeID: 0,
            LabelType: "",
            LabelDropdownData: [],
            printdesc: '',
            MDrawType: '',
            MdrawtypedropdownData: [],
            SLOCdropdownData: [],
            SLOC: '',
            MDrawTypeID: 0,
            SLOCID: 0,
            SearchingType: '',
            PrintersDropdownData: [],
            PrinterName: "",
            PrinterIP: "0",
            SelectPrintType: "Use Default Printer",
            PTypeID_Value: '',
            PrintersPort: 0,
            PTypeID: 0,
            MGrade: '',
            MGradeID: 0,
            MGradedropdownData: [],
            activeStockDetailsID: 0,
            MovementStockData: [], 
            MovementStockReport : [],
            DeleteMessage: "",
            DeleteMessageTitle: '',
            DeleteConfirmationShow: false,
            record:[]
        }
    }
    ClearDropdownData = () => {
        this.setState({
            dropdownData: [],
            WHdropdownData: [],
            TNdropdowndownData: [],
            SKUdropdownData: [],
            MTdropdownData: [],
            LCTNdropdownData: [],
            PLTdropdownData: [],
            sticky_show: false,
            DeleteMessage: "",
            DeleteMessageTitle: '',
            DeleteConfirmationShow: false,
        })
    }
    MovementStockTable_Columns: any = [
        { key: "1", title: `${this.props.t('CurrentStock.Tenant')}`, dataIndex: 'TenantCode' },
        { key: "2", title: `${this.props.t('CurrentStock.SKU')}`, dataIndex: 'MCode' },
        { key: "3", title: `${this.props.t('CurrentStock.SKU_Description')}`, dataIndex: 'MDescription' },
        { key: "4", title: `${this.props.t('CurrentStock.Batch_No')}`, dataIndex: 'BatchNo' },
        { key: "5", title: `${this.props.t('CurrentStock.Grade')}`, dataIndex: 'Grade' },
        { key: "6", title: `${this.props.t('CurrentStock.SLOC')}`, dataIndex: 'SLOC' },
        { key: "7", title: `${this.props.t('CurrentStock.Location')}`, dataIndex: 'Location' },
        { key: "8", title: `${this.props.t('CurrentStock.Carton_pallet')}`, dataIndex: 'CartonCode' },
        { key: "8", title: `${this.props.t('CurrentStock.Available_Qty')}`, dataIndex: 'Available_Qty' },
        {
                title: `${this.props.t('MaterialMasterList.Move_To_Qty')}`,
                dataIndex: '',
                align: "left",
                render: (text: any, record: any, index: any) =>
                    <Button onClick={() => this.MoveToQtyDeleteConfirm(record)} ><Tooltip placement="left" title={this.props.t('MaterialMasterList.Move_To_Qty')}>
                        Move To Qty.
                    </Tooltip>
                    </Button>
        },
    ]
    MoveToQtyDeleteConfirm = (record : any ) => {
        this.setState({
            DeleteConfirmationShow: true,
            DeleteMessage: 'Are you sure you want to move qty. ?',
            sticky_show: false,
            record:record
        })
    }
    handleMoveToQty = async (DeleteConfirmationShow : boolean ) => {
        this.setState({ DeleteConfirmationShow: false })
        if(DeleteConfirmationShow) {
        let UpsertMovementStockEntityObject = {
            "tenantID": this.state.TenantID,
            "materialMasterID": this.state.record.MaterialMasterID,
            "batchNo": this.state.record.BatchNo,
            "locationID": this.state.record.LocationID,
            "cartonID": this.state.record.CartonID,
            "slocid": this.state.record.SLocID,
            "GradeID": this.state.record.GradeID,
            "activeStockDetailsID": this.state.record.ActiveStockDetailsID
        }
            const res: any = await this.CurrentStockReportServiceobj.getUpsertMovementStock(UpsertMovementStockEntityObject);
            const getData = JSON.parse(res.data.result);
            if (res.status === 200) {
             if (getData.includes("Success")) {
                this.stickyText(true, 'success', 'Success', getData);
            }
            else if (getData.includes("Error")) {
                this.stickyText(true, 'warning', 'Warning', getData);
            }
        }
            return getData
        }
    }
    public handleChange = (e: any) => {
        if (e.target.name === "print") {
            const re = /^[0-9]*$/;
            if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
        }
    }
    async GetSearchList() {
        CurrentStockReportStoreCreation.ClearStore();
        if (this.state.WarehouseID === 0 || this.state.WarehouseID === null || this.state.WarehouseID === undefined) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Warehouse')}`)
            return false;
        }
        // if (this.state.TenantID === 0 || this.state.TenantID === null || this.state.TenantID === undefined) {
        //     this.stickyText(true, "error", "Error", "Please select Tenant")
        //     return false;
        // }
        let StockMovementReportEntityObject = {
            "searchType": Number(this.state.SearchingType),
            "searchText": this.state.Data,
            "tenantID": this.state.TenantID,
            "materialMasterID": this.state.MaterialMasterID,
            "mTypeID": this.state.MTypeID,
            "batchNo": this.state.BatchNo,
            "locationID": this.state.LocationID,
            "kitID": this.state.KitPlannerID,
            "accountID_New": this.UserInfo.AccountID,
            "tenantID_New": this.UserInfo.TenantID,
            "userTypeID_New": this.UserInfo.UserTypeID,
            "userID_New": this.UserInfo.UserID,
            "industryXML": "",
            "geN_MST_Industry_ID": this.state.IndustryID,
            "warehouseID": this.state.WarehouseID,
            "oemPartNo": this.state.OEMPartNo,
            "menuID": 7245,
            "rownumber": 1,
            "nofRecordsPerPage": this.state.PageSize,
            "IsExcel": 0,
            "cartonID": this.state.CartonID,
            "slocid": this.state.SLOCID,
            "drawTypeID": this.state.MDrawTypeID,
            "GradeID": this.state.MGradeID,
            "activeStockDetailsID": this.state.activeStockDetailsID
        }
        const res: any = await this.CurrentStockReportServiceobj.getMovementStockService(StockMovementReportEntityObject);
        var MovementStockReport1 = JSON.parse(res.data.result);
        var MovementStockReport = MovementStockReport1.Table;
        this.setState ({...this.state, MovementStockReport, sticky_show : false})
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "", TenantID: 0, TenantCode: "", PageIndex: 1, sticky_show: false });
        }
        this.ClearDropdownData();
        let WarehouseDropdownEntityObject: WarehouseDropdownEntityObject = {
            Prefix: prefix,
            UserId: this.UserInfo.UserID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetWHDropdown_UserDropdownService(WarehouseDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHdropdownData: tempData, sticky_show: false });
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value, PageIndex: 1, TenantID: 0, TenantCode: "", sticky_show: false, dropdownData: [] })
    }
    TenantAutoComplete = async (prefix: string) => {
        this.ClearDropdownData();
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantCode: "", MaterialMasterID: 0, MCode: "", MTypeID: 0, MTypeDesc: "", KitPlannerID: 0, KitCode: "", sticky_show: false });
        }

        let TenantDropdownEntityObject: TenantDropdownEntityObject = {
            prefix: prefix,
            whid: this.state.WarehouseID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetTenantsDropdown_WarehouseService(TenantDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.No_data_found')}`);
                this.setState({ TNdropdowndownData: [] });
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
                }
            }
            this.setState({ TNdropdowndownData: tempData, sticky_show: false });
        }
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value, sticky_show: false, TNdropdowndownData: [] })
    }
    MaterialAutoComplete = async (prefix: string) => {
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ MaterialMasterID: 0, MCode: "", KitPlannerID: 0, KitCode: "", sticky_show: false });
        }
        this.ClearDropdownData();

        let MaterialDropdownEntityObject: MaterialDropdownEntityObject = {
            prefix: prefix,
            TenantID: this.state.TenantID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetCC_MaterialsDropDownService(MaterialDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUdropdownData: tempData, sticky_show: false });
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value, sticky_show: false, dropdownData: [] })
    }
    SLOCAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ SLOCID: 0, SLOC: "", sticky_show: false });
        }
        let SLOCDropdownEntityObject: any = {
            prefix: prefix
        }
        const res: any = await this.CommonAutocompleteServiceobj.getSLOCDropdownService(SLOCDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].Id, value: getData[i].Code })
            }
        }
        this.setState({ SLOCdropdownData: tempData, sticky_show: false });
    }

    onSelectSLOC = (data: IKeyValueData[]) => {
        this.setState({ SLOCID: data[0].key, SLOC: data[0].value, sticky_show: false, dropdownData: [] })
    }
    LocationAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ LocationID: 0, Location: "", sticky_show: false });
        }
        this.ClearDropdownData();
        let LocationDropdownEntityObject: LocationDropdownEntityObject = {
            prefix: prefix,
            AccountID: this.UserInfo.AccountID,
            WarehouseID: this.state.WarehouseID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getLocationDropdowncurrentstockService(LocationDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].LocationID, value: getData[i].Location === null ? "" : getData[i].Location })
            }
        }
        this.setState({ LCTNdropdownData: tempData, sticky_show: false });
    }
    onSelectLocation = (data: IKeyValueData[]) => {
        this.setState({ LocationID: data[0].key, Location: data[0].value, sticky_show: false, LCTNdropdownData: [] })
    }
    PalletAutoComplete = async (prefix: string) => {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.No_data_found')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ CartonID: 0, CartonCode: "", sticky_show: false });
        }
        this.ClearDropdownData();
        let PalletDropdownEntityObject: PalletDropdownEntityObject = {
            prefix: prefix,
            WarehouseID: this.state.WarehouseID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getPalletDropdownService(PalletDropdownEntityObject);

        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CartonID, value: getData[i].CartonCode })
            }
        }
        this.setState({ PLTdropdownData: tempData, sticky_show: false });
    }
    onSelectPallet = (data: IKeyValueData[]) => {
        this.setState({ CartonID: data[0].key, CartonCode: data[0].value, sticky_show: false, PLTdropdownData: [] })
    }
    MaterialGradeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MGradeID: 0, MGrade: "", sticky_show: false });
        }
        let MaterialGradeDropdownEntityObject: any = {
            prefix: prefix,
            MaterialMasterID: this.state.MaterialMasterID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getMGrades(MaterialGradeDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].GradeId, value: getData[i].Grade })
            }
        }
        this.setState({ MGradedropdownData: tempData, sticky_show: false });
    }
    onSelectMaterialGrade = (data: IKeyValueData[]) => {
        this.setState({ MGradeID: data[0].key, MGrade: data[0].value, sticky_show: false, MGradedropdownData: [] })
    }
    MaterialTypeAutoComplete = async (prefix: string) => {
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ MTypeID: 0, MTypeDesc: "", sticky_show: false });
        }
        let MaterialTypeDropdownEntityObject: MaterialTypeDropdownEntityObject = {
            prefix: prefix,
            TenantID: this.state.TenantID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getMaterialTypeDropdownService(MaterialTypeDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MTypeID, value: getData[i].MType })
            }
        }
        this.setState({ MTdropdownData: tempData, sticky_show: false });
    }
    onSelectMaterialType = (data: IKeyValueData[]) => {
        this.setState({ MTypeID: data[0].key, MTypeDesc: data[0].value, sticky_show: false, dropdownData: [] })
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
    getDataFromSticky(show: boolean) {
        this.setState({ sticky_show: show })
    }
    render() {
        const { t } = this.props;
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
                           
                                     {
                                       this.state.DeleteConfirmationShow?
                                         <DeleteConfirmationComponent
                                           display={this.state.DeleteConfirmationShow}
                                           DeleteMessageTitle={this.state.DeleteMessageTitle}
                                           DeleteMessage={this.state.DeleteMessage}
                                           sendData={this.handleMoveToQty}
                                         />
                                         :
                                         <></>
                                     }
                        </>
                        <Card className='CurrentStockHeaderCard'>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WHdropdownData}
                                            onValueSelect={this.onSelectWarehouse}
                                            defaultValue={this.state.WHCode}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label={t('CurrentStock.Warehouse')}
                                        />
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TNdropdowndownData}
                                            onValueSelect={this.onSelectTenant}
                                            defaultValue={this.state.TenantCode}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantCode}
                                            label={t('CurrentStock.Tenant')}
                                        />
                                        {/* <span className="required-label"></span> */}
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SKUdropdownData}
                                            onValueSelect={this.onSelectMaterial}
                                            defaultValue={this.state.MCode}
                                            AutocompleteOnChange={this.MaterialAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MCode}
                                            label={t('CurrentStock.SKU')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.MTdropdownData}
                                            onValueSelect={this.onSelectMaterialType}
                                            defaultValue={this.state.MTypeDesc}
                                            AutocompleteOnChange={this.MaterialTypeAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MTypeDesc}
                                            label={t('CurrentStock.Material_Type')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.MGradedropdownData}
                                            onValueSelect={this.onSelectMaterialGrade}
                                            defaultValue={this.state.MGrade}
                                            AutocompleteOnChange={this.MaterialGradeAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MGrade}
                                            label={t('CurrentStock.Material_Grade')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                {/* <Row gutter={16}> */}
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.LCTNdropdownData}
                                            onValueSelect={this.onSelectLocation}
                                            defaultValue={this.state.Location}
                                            AutocompleteOnChange={this.LocationAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.Location}
                                            label={t('CurrentStock.Location')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required autoComplete='off'
                                            name="BatchNo"
                                            maxLength={20}
                                            value={this.state.BatchNo}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('CurrentStock.Batch_No')}</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.PLTdropdownData}
                                            onValueSelect={this.onSelectPallet}
                                            defaultValue={this.state.CartonCode}
                                            AutocompleteOnChange={this.PalletAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.CartonCode}
                                            label={t('CurrentStock.Pallet')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>

                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SLOCdropdownData}
                                            onValueSelect={this.onSelectSLOC}
                                            defaultValue={this.state.SLOC}
                                            AutocompleteOnChange={this.SLOCAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.SLOC}
                                            label='Storage Location'
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <span className="font_weight_500">Total Records [ {this.state.TotalCount} ]</span>
                                </Col>
                                <Col className="gutter-row button-alignment" span={18}>
                                    <Button onClick={() => this.GetSearchList()}>{t('CurrentStock.Search')}<SearchOutlined /></Button>
                                </Col>
                            </Row>
                            <Row >
                                <Col className="gutter-row button-alignment" span={24}>
                                    <Table
                                        rowKey="POHeaderID"
                                        className="table-striped-rows"
                                        columns={this.MovementStockTable_Columns}
                                        dataSource={this.state.MovementStockReport}
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: this.state.MovementStockReport !== undefined ? this.state.MovementStockReport.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Card>
                    </div >
                </Content>
            </div>
        )
    }
}
export default withTranslation()(MovementStock)