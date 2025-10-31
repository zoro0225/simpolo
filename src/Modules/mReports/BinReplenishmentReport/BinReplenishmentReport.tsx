import { Layout, Row, Col, Button, Table, Card } from 'antd';
import { SearchOutlined, FileExcelOutlined } from '@ant-design/icons';
import React from 'react';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { BinReplenishmentReportNewStore } from './BinReplenishmentReportStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from "xlsx-color";
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { WarehouseEntityObject } from './../CustomersReturnsNew/CustomersReturnsNewUtils';
import { IBinReplacementType, IKeyValueData, GetBinReplenishmentReportEntityObject } from './BinReplenishmentReportUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { observer } from 'mobx-react';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';

const { Content } = Layout;

@observer
class BinReplenishmentReport extends React.Component<any, IBinReplacementType> {
    columns: any = [];
    data: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    dropdownData: any = [];
    GetBinReplenishmentReportExportEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            SKUDropdownData: [],
            WHCode: '',
            UserId: 0,
            visible: false,
            WarehouseID: 0,
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCode: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
        }
        this.columns = [
            { title: `${this.props.t('BinReplenishmentReport.SKU')}`, dataIndex: 'MCode', },
            { title: `${this.props.t('BinReplenishmentReport.Suggested_Location')}`, dataIndex: 'SuggestedRepBin', },
            { title: `${this.props.t('BinReplenishmentReport.Min_Qty')}`, dataIndex: 'MinimumStockLevel',align:'right'  },
            { title: `${this.props.t('BinReplenishmentReport.Max_Qty')}`, dataIndex: 'MaximumStockLevel',align:'right'  },
            { title: `${this.props.t('BinReplenishmentReport.Available_Qty')}`, dataIndex: 'AvailableQty',align:'right' }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            SKUDropdownData: [],
        })
    }

    export = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('BinReplenishmentReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('BinReplenishmentReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        let GetBinReplenishmentReportExportEntityObject: GetBinReplenishmentReportEntityObject = {
            MaterialMasterId: this.state.MaterialMasterID,
            AccountID_New: this.UserInfo.AccountID,
            TenantID_New: this.state.TenantID,
            WarehouseID: this.state.WarehouseID
        }
        const res: any = await BinReplenishmentReportNewStore.MaterialTrackingExport(GetBinReplenishmentReportExportEntityObject)
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 25 }, { width: 20 }, { width: 20 }, { width: 20 }, { width: 15 }, { width: 15 }, { width: 20 }, { width: 20 }, { width: 20 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            // ----1    let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "BinReplenishmentReport.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('BinReplenishmentReport_StickyMsg.No_data_to_export'));
            this.componentDidMount();
        }
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseID: 0, WHCode: '',TenantID: 0, TenantCode: '',MaterialMasterID: 0, MCode: '' })
        }
        this.ClearDropdownData();
        let WarehouseEntityObject: WarehouseEntityObject = {
            UserId: this.UserInfo.UserID,
            prefix: prefix,
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(WarehouseEntityObject);
        const getData = JSON.parse(res.data.result)
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData })
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('BinReplenishmentReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantCode: '',MaterialMasterID: 0, MCode: '', })
        }
        this.ClearDropdownData();
        let TenantEntityObject: any = {
            whid: this.state.WarehouseID,
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantsDropdown_WarehouseService(TenantEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
            }
        }
        this.setState({ TenantDropdownData: tempData })
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
        this.ClearDropdownData();
    }
    MaterialAutoComplete = async (prefix: string) => {
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('BinReplenishmentReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (prefix === '') {
            this.setState({ MaterialMasterID: 0, MCode: '', })
        }
        this.ClearDropdownData();
        let MaterialEntityObject: any = {
           
            TenantID: this.state.TenantID,
            prefix: prefix,
        }
        const res: any = await this.DropdownServiceobj.GetCC_MaterialsDropDownService(MaterialEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUDropdownData: tempData })
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData();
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
    getDatafromChild(val: boolean) {
        this.setState({ sticky_show: val })
    }
    async BinReplenishmentReports() {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('BinReplenishmentReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('BinReplenishmentReport_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        let GetBinReplenishmentReportEntityObject: GetBinReplenishmentReportEntityObject = {
            MaterialMasterId: this.state.MaterialMasterID,
            AccountID_New: this.UserInfo.AccountID,
            TenantID_New: this.state.TenantID,
            WarehouseID: this.state.WarehouseID,
        }
        const BinReplenishmentReport: any = await BinReplenishmentReportNewStore.GetMaterialTracking_InStore(GetBinReplenishmentReportEntityObject)
        if (BinReplenishmentReport.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('BinReplenishmentReport_StickyMsg.No_Data_Found'));
        }
    }
    componentDidMount(){
        document.title = "FalconWMS - Bin Replenishment Report";
        BinReplenishmentReportNewStore.ClearStore();
    }
    public render() {
        const { BinReplenishmentReport } = BinReplenishmentReportNewStore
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
                                        sendData={this.getDatafromChild}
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
                                            options={this.state.WHDropdownData}
                                            onValueSelect={this.onSelectWarehouse}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.WHCode}
                                            key={this.state.WHCode}
                                            label={this.props.t('BinReplenishmentReport.Warehouse')}/>
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            onValueSelect={this.onSelectTenant}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.TenantCode}
                                            key={this.state.TenantCode}
                                            label={this.props.t('BinReplenishmentReport.Tenant')} />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SKUDropdownData}
                                            onValueSelect={this.onSelectMaterial}
                                            AutocompleteOnChange={this.MaterialAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.MCode}
                                            key={this.state.MCode}
                                            label={this.props.t('BinReplenishmentReport.SKU')} />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.BinReplenishmentReports()}>{this.props.t('BinReplenishmentReport.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{this.props.t('BinReplenishmentReport.Export')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            {BinReplenishmentReport.length <= 0 ? <></> :
                                <>
                                    <Row>
                                        <Col span={24}>
                                            <Table
                                                rowKey="UniqueID"
                                                className="table-striped-rows"
                                                columns={this.columns}
                                                dataSource={BinReplenishmentReport}
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: BinReplenishmentReport !== undefined ? BinReplenishmentReport.length <= 25 ? true : false : true
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                </>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}

export default withTranslation()(BinReplenishmentReport);