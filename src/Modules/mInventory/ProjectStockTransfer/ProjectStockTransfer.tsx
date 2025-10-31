import { Button, Col, Row, Layout, Table, Tooltip, Card, Pagination } from 'antd'
import { SearchOutlined, FileExcelOutlined, EditOutlined, SwapOutlined } from '@ant-design/icons';
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { observer } from 'mobx-react';
import { Link } from 'react-router-dom';
import XLSX from 'xlsx-color';
import FileSaver from 'file-saver';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { ProjectStockTransferService } from './ProjectStockTransferService.service';
import { ProjectStockTransferStoreCreation } from './ProjectStockTransferStore.store';
import React from 'react';
const { Content } = Layout;

declare global {
    interface Window {
        printLables(cmds: string): void;
        getPrintersListManually(): void;
    }
}

interface IKeyValueData {
    key: number
    value: string
}
interface IPrjctRefNo {
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    ProjectRefNoDropdownData: IKeyValueData[],
    WarehouseID: number,
    WHCode: string,
    TenantID: number,
    TenantName: string,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    SelecteRowsValues: any
    MaterialDropdownData: any
    MCode: string
    MaterialMasterID: number
    ProjectRefNo: string
    ProjectRefNoId: number
    ProjectStockTransferData: any
    columns: any
}
@observer
class ProjectStockTransfer extends React.Component<any, IPrjctRefNo> {
    Service: Service;
    DropdownServiceobj: CommonAutoCompleteServices;
    SearchOutboundObj: ProjectStockTransferService
    columns: any = [];
    data: any = [];
    WarehouseEntityObject: any = [];
    TenantEntityObject: any = [];
    OutboundSearchEntityObject: any = [];
    UserInfo: UserInfoEntity;
    checkedIDsTemp: any;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.SearchOutboundObj = new ProjectStockTransferService()
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            ProjectRefNoDropdownData: [],
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantName: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            SelecteRowsValues: [],
            MaterialDropdownData: [],
            MCode: "",
            MaterialMasterID: 0,
            ProjectRefNo: "",
            ProjectRefNoId: 0,
            ProjectStockTransferData: [],
            columns: []
        }
    }

    setColumns = () => {
        this.setState({
            columns: [
                { title: "Warehouse", dataIndex: 'WHCode' },
                { title: "Tenant", dataIndex: 'TenantName' },
                { title: "Project Ref. No.", dataIndex: 'ProjectRefNo' },
                { title: "SKU", dataIndex: "MCode" },
                { title: "GRN Done on", dataIndex: "GRNDate", render : (text:any)=>text?.split('T')[0] },
                {
                    title: "Available Qty.", dataIndex: 'QUANTITY', align: 'right'
                },
                {
                    title: "Release Qty.", dataIndex: 'TransferQuantity',
                    render: (text: any, record: any) =>
                        <input type='text' min="0" className='table_input_text'
                            name='TransferQuantity'
                            autoComplete="off"
                            value={text === null || text === undefined || text === '' ? '' : text}
                            onChange={(e) => { this.handleChangeQty(e, record) }} />
                }
            ]
        })
    }

    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            ProjectRefNoDropdownData: [],
            MaterialDropdownData: []
        })
    }
    handleChangeQty(e: any, record: any) {
        var input = e.target.value.replace(/  +/g, ' ');
        var tempData = Object.assign([], this.state.ProjectStockTransferData)
        let index = tempData.findIndex((data: any) => data.ROWID === record.ROWID)
        const re = /^\d{0,5}(\.\d{0,2})?$/;
        if (e.target.value === "0") {
            tempData[index].TransferQuantity = "0";
            this.stickyText(true, 'warning', 'warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_Enter_MoreThan_Zero')}`);
            this.setState({ ...this.state, ProjectStockTransferData: tempData, sticky_show: false });
            return false
        }
        else if (e.target.value === "" || re.test(e.target.value)) {
            if (tempData[index].QUANTITY < Number(e.target.value)) {
                this.stickyText(true, 'warning', 'warning', "Quantity exceeded");
                return false
            }
            else {
                tempData[index].TransferQuantity = e.target.value
                this.setState({ ...this.state, ProjectStockTransferData: tempData, sticky_show: false });
            }
        }
        this.setColumns()
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "", TenantID: 0, TenantName: "", ProjectRefNoId: 0, ProjectRefNo: "", MaterialMasterID: 0, MCode: "", sticky_show: false })
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "userid": this.UserInfo.UserID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData });
    }
    onSelectwarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "", ProjectRefNoId: 0, ProjectRefNo: "", MaterialMasterID: 0, MCode: "", sticky_show: false })
        }
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundSearchNew_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        this.ClearDropdownData();
        this.TenantEntityObject = {
            "whid": this.state.WarehouseID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantDropdown_WarehouseDropDownService(this.TenantEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ TenantDropdownData: tempData });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    ProjectRefNoAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ ProjectRefNoId: 0, ProjectRefNo: "", MaterialMasterID: 0, MCode: "", sticky_show: false })
        }
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundSearchNew_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select tenant");
            return false;
        }
        this.ClearDropdownData();
        this.TenantEntityObject = {
            "MATERIALMASTERID": 0,
            "LOCATIONID": 0,
            "CARTONID": 0,
            "TENANTID": this.state.TenantID,
            "BatchNo": "",
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetProjectRefNoDropDownService(this.TenantEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: i + 1, value: getData[i].ProjectRefNo })
            }
        }
        this.setState({ ProjectRefNoDropdownData: tempData });
    }
    onSelectProjectRefNo = (data: IKeyValueData[]) => {
        this.setState({ ProjectRefNoId: data[0].key, ProjectRefNo: data[0].value })
        this.ClearDropdownData();
    }
    SKUAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ MaterialMasterID: 0, MCode: "", sticky_show: false });
        }
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundSearchNew_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select tenant");
            return false;
        }
        if (this.state.ProjectRefNo === null || this.state.ProjectRefNo === undefined || this.state.ProjectRefNo === "") {
            this.stickyText(true, 'warning', 'Warning', "Please select project reference number");
            return false;
        }
        this.ClearDropdownData();
        let McodeEntityObject = {
            "prefix": prefix,
            "TenantID": this.state.TenantID,
            "Projectrefno": this.state.ProjectRefNo
        }
        const res: any = await this.DropdownServiceobj.GetProjectBasedSKUDropdownService(McodeEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ MaterialDropdownData: tempData, sticky_show: false });
    }
    onSelectSKU = (data: IKeyValueData[]) => {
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
    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
    }
    async GetSearchList() {
        this.setState({ sticky_show: false })
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundSearchNew_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select tenant");
            return false;
        }
        if (this.state.ProjectRefNo === null || this.state.ProjectRefNo === undefined || this.state.ProjectRefNo === "") {
            this.stickyText(true, 'warning', 'Warning', "Please select project reference number");
            return false;
        }
        this.setState({ ProjectStockTransferData: [] })
        let GetPrjctTransferEntityObject =
        {
            "TenantID": this.state.TenantID,
            "MaterialMasterID": this.state.MaterialMasterID,
            "ProjectRefNo": this.state.ProjectRefNo,
            "WareHouseId": this.state.WarehouseID
        };
        const res: any = await ProjectStockTransferStoreCreation.GetProjectStockTransferStore(GetPrjctTransferEntityObject);
        if (!res) {
            this.stickyText(true, 'error', 'Error', `${this.props.t('OutboundSearchNew_StickyMsg.NoData')}`);
            this.setState({ ...this.state, ProjectStockTransferData: [] })
            return false;
        }
        else {
            this.setState({ ...this.state, ProjectStockTransferData: res })
        }
        this.setColumns()
    }
    async componentDidMount() {
        document.title = "FalconWMS - Project Stock Transfer";
    }

    export = async () => {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundSearchNew_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select tenant");
            return false;
        }
        if (this.state.ProjectRefNo === null || this.state.ProjectRefNo === undefined || this.state.ProjectRefNo === "") {
            this.stickyText(true, 'warning', 'Warning', "Please select project reference number");
            return false;
        }
        const fileExtension = ".xlsx";
        const fileType =
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
        let ProjectStockTransferDataEntityObject =
        {
            "TenantID": this.state.TenantID,
            "MaterialMasterID": this.state.MaterialMasterID,
            "ProjectRefNo": this.state.ProjectRefNo,
            "WareHouseId": this.state.WarehouseID
        };
        const res: any = await ProjectStockTransferStoreCreation.GetExcelProjectStockTransferStore(ProjectStockTransferDataEntityObject);
        if (res.length) {
            const ws = XLSX.utils.json_to_sheet(res);
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                ws[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            ws['!cols'] = [{ width: 15 }, { width: 15 }, { width: 15 }, { width: 13 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 10 },
            { width: 15 }, { width: 15 }, { width: 15 }, { width: 13 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 10 }];
            const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
            const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
            const data = new Blob([excelBuffer], { type: fileType });
            FileSaver.saveAs(data, "ProjectStockRelease" + fileExtension);
        }
    }

    onSelectChange = (selectedRowKeys: any, selectedRows: any) => {
        this.setState({ SelecteRowsValues: selectedRows, sticky_show: false });
    };

    Transfer = async () => {
        if (!this.state.SelecteRowsValues.length) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_select_atleast_one_SKU')}`);
            return false;
        }
        let obj: any = [];
        obj = this.state.SelecteRowsValues;
        let temp: any = [];
        for (var i = 0; i < obj.length; i++) {
            var TransferQuantity = obj[i].TransferQuantity !== undefined || obj[i].TransferQuantity !== null || obj[i].TransferQuantity !== "" ? obj[i].TransferQuantity : 0
            temp.push({
                "TransferQuantity": Number(obj[i]?.TransferQuantity),
                "MaterialMasterID": obj[i].MaterialMasterID,
                "MaterialTransactionID": obj[i].MaterialTransactionID,
                "GRNDate": obj[i].GRNDate?.split('T')?.[0]
            })
            if (TransferQuantity <= 0) {
                this.stickyText(true, 'warning', 'Warning', "Please enter transfer quantity for selected records");
                return false;
            }
        }
        let TransferEntityObject =
        {
            "userID": this.UserInfo.UserID,
            "ProjectRefNo": this.state.ProjectRefNo,
            "WarehouseID": this.state.WarehouseID,
            "TenantID": this.state.TenantID,
            "OBJ": temp
        }
        const res: any = await ProjectStockTransferStoreCreation.TransferProjectStockStore(TransferEntityObject);
        if (res.length) {
            if (res[0]?.N === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('ReleaseOBDItems_StickyMsg.OBD_SKU_Released_Successfully')}`);
                setTimeout(() => {
                    this.GetSearchList();
                }, 2000)
            }
            else {
                this.stickyText(true, 'error', 'Error', res?.Error);
                return false;
            }
        }
        else {
            this.GetSearchList();
        }
    }

    public render() {
        const { SelecteRowsValues, ProjectStockTransferData } = this.state;
        const rowSelection = { SelecteRowsValues, onChange: this.onSelectChange };
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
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
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WHDropdownData}
                                            defaultValue={this.state.WHCode}
                                            onValueSelect={this.onSelectwarehouse}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label={t('OutboundSearchNew.Warehouse')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            defaultValue={this.state.TenantName}
                                            onValueSelect={this.onSelectTenant}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantName}
                                            label={t('OutboundSearchNew.Tenant_Name')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>

                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.ProjectRefNoDropdownData}
                                            defaultValue={this.state.ProjectRefNo}
                                            onValueSelect={this.onSelectProjectRefNo}
                                            AutocompleteOnChange={this.ProjectRefNoAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.ProjectRefNo}
                                            label="Project Ref. No."
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.MaterialDropdownData}
                                            onValueSelect={this.onSelectSKU}
                                            AutocompleteOnChange={this.SKUAutoComplete}
                                            defaultValue={this.state.MCode}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MCode}
                                            label={t('InboundDetails.SKU')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={10}></Col>
                                <Col className="gutter-row button-alignment" span={14}>
                                    <Button onClick={() => this.GetSearchList()}>{t('OutboundSearchNew.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{t('OutboundSearchNew.Export_Excel')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            {ProjectStockTransferData.length <= 0 ? <></> :
                                <>
                                    <Row gutter={16}>
                                        <Col span={24} className="Table_Scroll">
                                            <Table
                                                rowKey="ROWID"
                                                columns={this.state.columns}
                                                rowSelection={rowSelection}
                                                className='table-striped-rows '
                                                dataSource={ProjectStockTransferData}
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: ProjectStockTransferData !== undefined ? ProjectStockTransferData.length <= 25 ? true : false : true
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                    {ProjectStockTransferData[0].IsTransfer === 1 ?
                                        <Row gutter={16}>
                                            <Col className="gutter-row button-alignment" span={18}></Col>
                                            <Col className="gutter-row button-alignment" span={6}>
                                                <Button onClick={() => this.Transfer()}>Transfer<SwapOutlined /></Button>
                                            </Col>
                                        </Row>
                                        : <></>
                                    }
                                </>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}
export default withTranslation()(ProjectStockTransfer)