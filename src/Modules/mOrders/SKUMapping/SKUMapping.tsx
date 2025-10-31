import { Component } from 'react';
import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Tooltip, Table, Modal, Card } from 'antd';
import { SearchOutlined, FileExcelOutlined, CloseOutlined, EditOutlined, SaveOutlined } from '@ant-design/icons';
import { SKUMappingStoreCreation } from './SKUMappingStore.store';
import { SKUMappingService } from './SKUMappingService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import XLSX from 'xlsx-color';
import { Excel, pageSizeOptions } from './../../../Auth/Api/Env'
import StickyText from '../../../common/StickyText/StickyText';
import {
    IDetailsProps,
    IKeyValueData,
    IMaterialMaster
} from "./SKUMappingUtils";
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import ImportExcel from '../../../common/ImportExcel/ImportExcel';
const { Content } = Layout;

@observer
class MaterialMasterList extends Component<any, IDetailsProps, IMaterialMaster> {
    DropdownServiceobj: DropdownService;
    MaterialMasterListColumns: any = [];
    SKUMappingListObj: SKUMappingService;
    UserInfo: UserInfoEntity;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    handleCancel: () => void;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new DropdownService();
        this.SKUMappingListObj = new SKUMappingService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            sticky_show: true,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            TenantID: 0,
            TenantName: '',
            MaterialmasterID: 0,
            MCode: '',
            PageSize: 25,
            PageIndex: 1,
            visible: false,
            TenantDropdownData: [],
            MaterialDropdownData: [],
            WHDropdownData: [],
            WarehouseID: 0,
            WHCode: "",
            ZoneDropdownData: [],
            LocationZoneID: 0,
            LocationZoneCode: "",
            RowData: []
        }
        this.MaterialMasterListColumns = [
            {
                key: '1', title: <div>{this.props.t('MaterialMasterList.SKU')}<div className="SKUDesc">{this.props.t('MaterialMasterList.Description')}</div></div>,
                dataIndex: 'SKU',
                render: (text: any, record: any, index: any) =>
                    <span>
                        {text}<br /><span className='SKUDesc'> {record.Desc} </span>
                    </span>
            },
            { key: '3', title: <Tooltip title={this.props.t('MaterialMasterList.Material_Type')}>{this.props.t('MaterialMasterList.M_Type')}</Tooltip>, dataIndex: 'MType' },
            { key: '4', title: <Tooltip title={this.props.t('MaterialMasterList.Material_Group')}>{this.props.t('MaterialMasterList.M_Group')}</Tooltip>, dataIndex: 'Mgroup', },
            { key: '5', title: `${this.props.t('MaterialMasterList.Tenant_Code')}`, dataIndex: 'TenantCode' },
            // { key: '6', title: `${this.props.t('MaterialMasterList.Supplier_Code')}`, dataIndex: 'SupplierCode' },
            { key: '8', title: `${this.props.t('MaterialMasterList.Weight')}`, dataIndex: 'Weight' },
            { key: '7', title: `${this.props.t('MaterialMasterList.BUoM')}`, dataIndex: 'UoM' },
            {
                title: `${this.props.t('MaterialMasterList.Edit')}`,
                dataIndex: 'Edit',
                align: "center",
                render: (text: any, record: any, index: any) =>
                    <span onClick={() => this.showmodal(record)}>
                        <Tooltip placement="left" title={this.props.t('MaterialMasterList.Edit')}>
                            <EditOutlined />
                        </Tooltip>
                    </span>
            }
        ];

        this.handleCancel = () => {
            this.setState({ visible: false, sticky_show:false, ZoneDropdownData:[], LocationZoneID:0, LocationZoneCode:"" },
                () => { this.forceUpdate(); }
            );
        }
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            TenantDropdownData: [],
            MaterialDropdownData: []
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
    getExcelData = async (data: any, sheetName: any) => {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (sheetName !== "UnmappedSKUList") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Valid_Excel')}`);
            return false;
        }
        if (data.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Valid_Data')}`);
            return false;
        }
        var tempExcelData: any = [];
        var index = 0;
        for (const element of data) {
            index += 1;
            if (element.SKU === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_SKU_at_row_no')}` + index);
                return false;
            }
            // else {
            //     var PartNumber = element.SKU;
            //     // var resultPartNumberAT = PartNumber.indexOf('&');
            //     var resultPartNumberHash = PartNumber.indexOf('#');
            //     var resultPartNumberDollor = PartNumber.indexOf('$');
            //     var resultPartNumberStrar = PartNumber.indexOf('*');
            //     if (/*resultPartNumberAT >= 0 || */resultPartNumberHash >= 0 || resultPartNumberDollor >= 0 || resultPartNumberStrar >= 0) {
            //         this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Contains_special_character_in_SKU_at_row_no')}` + index);
            //         return false;
            //     }
            // }
            else {
                var PartNumber = element.SKU;
                var regex = /[%\[\]'";^~]/;
                if (regex.test(PartNumber)) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Contains_special_character_in_SKU_at_row_no')}` + index);
                    return false;
                }
            }
            if (element.Description === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Item_Description_Short_at_row_no')}` + index);
                return false;
            }
            if (element["Material Type"] === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Material_Type_at_row_no')}` + index);
                return false;
            }
            else {
                var MaterialType = element["Material Type"];
                var resultMaterialType = MaterialType.indexOf('&');
                if (resultMaterialType >= 0) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Valid_Material_Type_at_row_no')}` + index);
                    return false;
                }
            }
            if (element["Material Group"] === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Material_Group_Code_at_row_no')}` + index);
                return false;
            }
            if (element.BUoM === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_UoM_at_row_no')}` + index);
                return false;
            }
            if (element["Tenant Code"] === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Tenant_Code_at_row_no')}` + index);
                return false;
            }
            if (element.Zone === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Zone_Code')}` + index);
                return false;
            }
            tempExcelData.push({
                SKU: element.SKU,
                MType: element["Material Type"],
                Mgroup: element["Material Group"],
                Desc: element.Description,
                UoM: element.BUoM,
                TenantCode: element["Tenant Code"],
                Zone: element.Zone
            })
        }
        LoginStoreCreation.SpinLoading(true)
        let ImportExcelEntityObject: any = {
            DataJson: tempExcelData,
            UserID: this.UserInfo.UserID,
            WarehouseID:this.state.WarehouseID,
            TenantID: this.state.TenantID
        }
        const res: any = await this.SKUMappingListObj.SaveUnMappedSKUService(ImportExcelEntityObject);
        var ExcelRes = JSON.parse(res.data.result);
        if (res.status === 200) {
            if (ExcelRes.Table[0].N === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('MaterialMasterList_StickyMsg.Successfully_Imported')}`);
                this.WindoReload();
                return false
            }
            if (ExcelRes?.Table[0]?.S) {
                this.stickyText(true, 'error', 'Error', ExcelRes?.Table[0].S);
                this.WindoReload();
                return false
            }
        }
    }
    WindoReload = () => {
        setTimeout(() => {
            window.location.reload();
        }, 3000)
    }

    export = async () => {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        let ExportMaterialMasterEntityObject = {
            MaterialMasterID: this.state.MaterialmasterID,
            UserID: this.UserInfo.UserID,
            WarehouseID: this.state.WarehouseID,
            TenantID: this.state.TenantID
        };
        const res: any = await SKUMappingStoreCreation.getMaterialMasterStoreExport(ExportMaterialMasterEntityObject);
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            workSheet['A1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            workSheet['B1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            workSheet['C1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            workSheet['D1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            workSheet['E1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            workSheet['F1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            workSheet['G1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            workSheet['H1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true, color: { rgb: Excel.ExcelHeaderMandatoryColor } } }
            workSheet['!cols'] = [{ width: 25 }, { width: 35 }, { width: 30 }, { width: 30 }, { width: 25 }, { width: 25 }, { width: 25 }, { width: 25 }];

            XLSX.utils.book_append_sheet(workBook, workSheet, "UnmappedSKUList")
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            XLSX.writeFile(workBook, "SKUMapping.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.No_Data_to_Export')}`)
            this.GetListBySearch();
        }
    }
    showmodal(record: any) {
        if (record) {
            this.setState({
                RowData : record,
                visible: true,
                sticky_show: false
            })
        }
    }

    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "", TenantID: 0, TenantName: "", MCode: '', sticky_show: false })
        }
        this.ClearDropdownData();
        let WarehouseEntityObject = {
            "USERID": this.UserInfo.UserID,
            "Prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetWHDropdown_UserDropdownService(WarehouseEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData, sticky_show: false });
    }
    onSelectwarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value, TenantID: 0, TenantName: "" })
        this.ClearDropdownData();
    }

    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: '', MCode: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let TenantDropdownEntityObject: any = {
            prefix: prefix,
            whid: this.state.WarehouseID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetTenantsDropdown_WarehouseService(TenantDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
            }
            this.setState({ TenantDropdownData: tempData, sticky_show: false });
        }
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }

    MaterialAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MCode: '',MaterialmasterID:0, sticky_show: false });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        let MaterialDataEntityObject: any = {
            prefix: prefix,
            AccountID: this.UserInfo.AccountID,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetMCodeDropdownService(MaterialDataEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.No_Data_Found')}`);
                this.setState({ MaterialDropdownData: [], sticky_show: true });
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
                }
                this.setState({ MaterialDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialmasterID: data[0].key,MCode: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    ZoneAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ LocationZoneID: 0, LocationZoneCode: "", sticky_show: false });
        }
        let ZonesListEntityObject = {
            "warehouseID": this.UserInfo.Warehouses,
            "accountID": this.UserInfo.AccountID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetZonesListLMService(ZonesListEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].LocationZoneID, value: getData[i].LocationZoneCode })
                }
                this.setState({ ZoneDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.No_data_found')}`);
                return false;
            }
        }
    }
    onSelectZone = (data: any) => {
        this.setState({ LocationZoneID: data[0].key, LocationZoneCode: data[0].value, sticky_show: false })
    }

    GetListBySearch = async() => {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        let MaterialMasterEntityObject = {
            MaterialMasterID: this.state.MaterialmasterID,
            UserID: this.UserInfo.UserID,
            WarehouseID: this.state.WarehouseID,
            TenantID: this.state.TenantID
        };
        const temp = await SKUMappingStoreCreation.getUnmappedSKUListStore(MaterialMasterEntityObject);
        if (temp === 0) {
            this.stickyText(true, 'warning', 'Warning', 'No data found');
        }
    }
    SaveSKUZone = async () => {
        if (this.state.LocationZoneID === 0 || this.state.LocationZoneID === null || this.state.LocationZoneID === undefined) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Zone')}`);
            return false;
        }
        let tempExcelData: any = [];
        tempExcelData.push({
            SKU: this.state.RowData.SKU,
            MType: this.state.RowData.MType,
            Mgroup: this.state.RowData.Mgroup,
            Desc: this.state.RowData.Desc,
            UoM: this.state.RowData.UoM,
            TenantCode: this.state.RowData.TenantCode,
            Zone: this.state.LocationZoneCode
        })
        let ImportExcelEntityObject: any = {
            DataJson: tempExcelData,
            UserID: this.UserInfo.UserID,
            WarehouseID: this.state.WarehouseID,
            TenantID: this.state.TenantID
        }
        const res: any = await this.SKUMappingListObj.SaveUnMappedSKUService(ImportExcelEntityObject);
        var ExcelRes = JSON.parse(res.data.result);
        if (res.status === 200) {
            if (ExcelRes.Table[0].N === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('MaterialMasterList_StickyMsg.Successfully_configured')}`);
                setTimeout(() => {
                    this.handleCancel()
                    this.GetListBySearch();
                }, 3000)
                return false
            }
            if (ExcelRes?.Table[0]?.S) {
                this.stickyText(true, 'error', 'Error', ExcelRes?.Table[0].S);
                setTimeout(() => {
                    this.handleCancel()
                }, 3000)
                return false
            }
        }
    }
    componentDidMount = async () => {
        document.title = "FalconWMS - Material Master List";
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "P_PrintQuantity" || e.target.name === "P_MRP") {
            if (input === "") {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
            else {
                const re = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;;
                if (re.test(input)) {
                    this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
                }
            }
        }
        else if (e.target.name === "MCode") {
            const v = input.toString().replace(/ /g, '');
            if (v.length === 0 && e.which === 32) e.preventDefault();
            else if (input[0] === ' ') input = input.replace(/ /, '');
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });

        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    handleok = () => {
        this.setState({
            visible: false
        })
    }

    public render() {
        const { UnmappedSKUList } = SKUMappingStoreCreation;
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
                        </>
                        <Card>
                            <Row gutter={16}>
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WHDropdownData}
                                            defaultValue={this.state.WHCode}
                                            onValueSelect={this.onSelectwarehouse}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label='Warehouse'
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            onValueSelect={this.onSelectTenant}
                                            defaultValue={this.state.TenantName}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantName}
                                            label={t('MaterialMasterList.Tenant')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row " span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.MaterialDropdownData}
                                            onValueSelect={this.onSelectMaterial}
                                            defaultValue={this.state.MCode}
                                            key={this.state.MCode}
                                            AutocompleteOnChange={this.MaterialAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            label={t('MaterialMasterList.SKU')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.GetListBySearch()}>{t('MaterialMasterList.Search')} <SearchOutlined /></Button>
                                    <Button onClick={() => this.export()} style={{ padding: '5px 8px' }}>{t('MaterialMasterList.Export_Excel')}<FileExcelOutlined /></Button>                                    
                                </Col>
                            </Row>
                            <Row gutter={22}>
                                <Col className="gutter-row" span={6}>
                                    { UnmappedSKUList.length ? <span className="font_weight_500">{t('MaterialMasterList.Total_Materials')} [{UnmappedSKUList?.length ? UnmappedSKUList?.length : 0}]</span> : <></> }
                                </Col>
                                <Col className="gutter-row button-alignment" span={24}>
                                    <ImportExcel sendData={this.getExcelData} btnText={t('MaterialMasterList.Import')} />
                                </Col>
                            </Row>
                            <Row>
                                <Col span={24}>
                                    { UnmappedSKUList.length ?
                                        <Table
                                            rowKey="R_ID"
                                            columns={this.MaterialMasterListColumns}
                                            dataSource={UnmappedSKUList}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 25,
                                                hideOnSinglePage: UnmappedSKUList !== undefined ? UnmappedSKUList.length <= 25 ? true : false : true
                                            }}
                                        />
                                        : <></>
                                    }
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
                <Modal
                    //..........................Print Modal..................................
                    title="Zone Configuration"
                    visible={this.state.visible}
                    onOk={this.handleok}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="close" onClick={this.handleCancel}>
                            {t('MaterialMasterList.Cancel')}<CloseOutlined />
                        </Button>,
                        <Button key="ok" onClick={this.SaveSKUZone}>
                            {t('MaterialMasterList.Save')}<SaveOutlined />
                        </Button>
                    ]}
                >
                    <Row gutter={24}>
                        <Col className="gutter-row" span={24}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.ZoneDropdownData}
                                    onValueSelect={this.onSelectZone}
                                    AutocompleteOnChange={this.ZoneAutoComplete}
                                    defaultValue={this.state.LocationZoneCode}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.LocationZoneCode}
                                    label={t('LocationManger.Zone')}
                                />
                                <span className="required-label"></span>
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                    </Row>
                </Modal>
            </div>
        )
    }
}
export default withTranslation()(MaterialMasterList)