import { Button, Card, Col, Pagination, Row, Table } from "antd";
import { Content } from "antd/lib/layout/layout";
import React from "react";
import { withTranslation } from "react-i18next";
import StickyText from "../../../common/StickyText/StickyText";
import Autocomplete from "../../../common/AutoComplete/MerlinAutoComplete";
import { CalendarOutlined, FileExcelOutlined, SearchOutlined } from '@ant-design/icons';
import { CommonAutoCompleteServices } from "../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service";
import { LoginStoreCreation } from "../../General/Login/LoginStore.store";
import { UserInfoEntity } from "../../General/Login/LoginUtils";
import { Excel, pageSizeOptions } from "../../../Auth/Api/Env";
import XLSX from 'xlsx-color';
import { VehicleManagementReportService } from "./VehicleManagementReportService.service";

interface IKeyValueData {
    key: number,
    value: string
}
interface IVehicleData {
    TableData: any[],
    WHDropdownData: IKeyValueData[],
    WHCode: string;
    WarehouseID: number;
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    PageSize: number,
    PageIndex: number,
    TotalCount: number,
    VehicleRegNoDropdownData: any
    DockDropdownData:any
    DockID: number
    DockName: string
    VehicleRegNo: string
}

class VehicleManagementReport extends React.Component<any, IVehicleData> {
    columns: any = [];
        DropdownServiceobj: CommonAutoCompleteServices;
        VehicleManagementServiceobj: VehicleManagementReportService;
        UserInfo: UserInfoEntity;
        constructor(props: any) {
            super(props);
            this.DropdownServiceobj = new CommonAutoCompleteServices();
            this.VehicleManagementServiceobj = new VehicleManagementReportService();
            const { jwtToken } = LoginStoreCreation;
            this.UserInfo = JSON.parse(jwtToken);
            this.state = {
                TableData: [],
                WHDropdownData: [],
                WHCode: '',
                WarehouseID: 0,
                DockID: 0,
                DockName: '',
                DockDropdownData: [],
                VehicleRegNo: "",
                VehicleRegNoDropdownData: [],
                sticky_show: false,
                sticky_type: '',
                sticky_title: '',
                sticky_message: '',
                PageSize: 25,
                PageIndex: 1,
                TotalCount: 0
            }
            this.columns = [
                { title: `${this.props.t('ExpiryDateReport.VehicleNumber')}`, dataIndex: 'VehicleNumber' },
                { title: `${this.props.t('ExpiryDateReport.Ref_Number')}`, dataIndex: 'OBDNumber' },
                { title: `${this.props.t('ExpiryDateReport.Vehicle_Type')}`, dataIndex: 'VehicleType' },
                { title: `${this.props.t('DockManagement.Drivercontactno')}`, dataIndex: 'Drivercontactno', align:'right' },
                { title: `${this.props.t('ExpiryDateReport.Gate_In_Time')}`, dataIndex: 'GateInTime' },
                { title: `${this.props.t('ExpiryDateReport.Pre_Load_Weight')}`, dataIndex: 'PreLoadWeight', align:'right' },
                { title: `${this.props.t('DockManagement.Dock')}`, dataIndex: 'Dock' },
                { title: `${this.props.t('ExpiryDateReport.Dock_in_Time')}`, dataIndex: 'DockinTime' },
                { title: `${this.props.t('ExpiryDateReport.Loading_Start_time')}`, dataIndex: 'LoadingStarttime' },
                { title: `${this.props.t('ExpiryDateReport.Loading_Completion_Time')}`, dataIndex: 'LoadingCompletionTime' },
                { title: `${this.props.t('DockManagement.DockOut')}`, dataIndex: 'DockOut' },
                { title: `${this.props.t('ExpiryDateReport.Post_Load_Weight')}`, dataIndex: 'PostLoadWeight', align:'right' },
                { title: `${this.props.t('ExpiryDateReport.PGI_Time')}`, dataIndex: 'PGITime' },
                { title: `${this.props.t('ExpiryDateReport.Gate_Out_Time')}`, dataIndex: 'GateOutTime' }
            ];
        }
        stickyText(show: boolean, type: string, title: string, message: string) {
            this.setState({
                sticky_show: show,
                sticky_type: type,
                sticky_message: message,
                sticky_title: title,
            })
            return false;
        }
        getDatafromChild(val: boolean) {
            this.setState({
                sticky_show: val
            })
        }
        ClearDropdownData = () => {
            this.setState({
                sticky_show: false,
                WHDropdownData: [],
            })
        }
        WarehouseAutoComplete = async (prefix: string) => {
            if (prefix === '') {
                this.setState({ WarehouseID: 0, WHCode: '', DockID: 0, DockName: '',VehicleRegNo:"" })
            }
            this.ClearDropdownData();
            let WarehouseEntityObject: any = {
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
        VehicleAutoComplete = async (prefix: string) => {
                if (prefix === "") {
                    this.setState({ VehicleRegNo: '' });
                }
                this.ClearDropdownData();
                let VehicleEntityObject = {
                    IsInbound: 0
                }
                const res: any = await this.DropdownServiceobj.GetVehicleListService(VehicleEntityObject);
                var getData = JSON.parse(res.data.result);
                if (getData.length === 0) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.No_Data_Found')}`);
                    return false;
                }
                var tempData = [];
                if (res.status === 200) {
                    for (var i = 0; i < getData.length; i++) {
                        tempData.push({ key: getData[i].InboundDockId, value: getData[i].VehicleNo })
                    }
                }
                this.setState({ VehicleRegNoDropdownData: tempData, sticky_show: false });
            }
            onSelectVehicle = (data: any) => {
                this.setState({ VehicleRegNo: data[0].value })
                this.ClearDropdownData();
            }
            DocksAutoComplete = async (prefix: string) => {
                if (prefix === "") {
                    this.setState({ DockID: 0, DockName: '' });
                }
                this.ClearDropdownData();
                let DocksEntityObject = {
                    Warehouseid: this.state.WarehouseID,
                    IsInbound: 0
                }
                const res: any = await this.DropdownServiceobj.GetDocksService(DocksEntityObject);
                var getData = JSON.parse(res.data.result).Table;
                if (getData.length === 0) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.No_Data_Found')}`);
                    return false;
                }
                var tempData = [];
                if (res.status === 200) {
                    for (var i = 0; i < getData.length; i++) {
                        tempData.push({ key: getData[i].DockID, value: getData[i].DockName })
                    }
                }
                this.setState({ DockDropdownData: tempData, sticky_show: false });
            }
            onSelectDocks = (data: IKeyValueData[]) => {
                this.setState({ DockID: data[0].key, DockName: data[0].value })
                this.ClearDropdownData();
            }
        public handleChange = (e: any) => {
            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
        }
        async GetDataBySearch() {
            if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Warehouse'));
                return false;
            }
            let GetLoadingScanObject: any = {
                "warehouseID": this.state.WarehouseID,
                "Dockid":this.state.DockID,
                "VehicleNo":this.state.VehicleRegNo,
                "isExcel": 0,
                "pageSize": this.state.PageSize,
                "pageIndex": this.state.PageIndex
            }
            const res: any = await this.VehicleManagementServiceobj.getVehicleInOutDataService(GetLoadingScanObject);
            var getData = JSON.parse(res.data.result)
            if (!getData.Table.length) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.No_data_found'));
                this.setState({ ...this.state, TableData: [] });
                return false;
            }
            else {
                this.setState({ ...this.state, TableData: getData?.Table, TotalCount: getData?.Table1?.[0].TotalRecords });
            }
        }
        onChangePagination = async (page: any, PageSize: any) => {
            if (page === 0) {
                page = 1
            }
            let GetLoadingScanObject: any = {
                "warehouseID": this.state.WarehouseID,
                "Dockid":this.state.DockID,
                "VehicleNo":this.state.VehicleRegNo,
                "isExcel": 0,
                "pageSize": PageSize,
                "pageIndex": page
            }
            const res: any = await this.VehicleManagementServiceobj.getVehicleInOutDataService(GetLoadingScanObject);
            var getData = JSON.parse(res.data.result).Table
            this.setState({ ...this.state, TableData: getData, PageSize: PageSize, PageIndex: page });
        };
        export = async () => {
            if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Warehouse'));
                return false;
            }
            let GetLoadingScanExcelObject: any = {
                "warehouseID": this.state.WarehouseID,
                "Dockid":this.state.DockID,
                "VehicleNo":this.state.VehicleRegNo,
                "isExcel": 1,
                "pageSize": this.state.PageSize,
                "pageIndex": this.state.PageIndex
            }
            const res: any = await this.VehicleManagementServiceobj.getVehicleInOutDataService(GetLoadingScanExcelObject);
            var getData = JSON.parse(res.data.result).Table
            if (getData.length) {
                const workSheet = XLSX.utils.json_to_sheet(getData);
                const workBook = XLSX.utils.book_new()
                var len = Object.keys(getData[0]).length + 65;
                for (let i = 65; i < len; i++) {
                    workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                }
                workSheet['!cols'] = [{ width: 15 }, { width: 30 }, { width: 10 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 18 }, { width: 18 }];
                XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
                //Buffer
                //let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
                //Binary string
                XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
                //Download
                XLSX.writeFile(workBook, "VehicleManagementReport.xlsx")
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.No_data_to_export'));
                this.componentDidMount();
            }
        }
    componentDidMount() {
        document.title = "FalconWMS - Vehicle Management Report";
    }
    public render() {
        const { t } = this.props;
        const { TableData, TotalCount } = this.state;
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
                            <Row gutter={24}>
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
                                            label={this.props.t('IBSummaryReport.Warehouse')} />
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row Dashboard-card-col" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.VehicleRegNoDropdownData}
                                            onValueSelect={this.onSelectVehicle}
                                            AutocompleteOnChange={this.VehicleAutoComplete}
                                            aPICallRequired={true}
                                            defaultValue={this.state.VehicleRegNo}
                                            PrefixMinLenght={0}
                                            key={this.state.VehicleRegNo}
                                            label={t('InboundDetails.Vehicle_Reg_No')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row Dashboard-card-col" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.DockDropdownData}
                                            onValueSelect={this.onSelectDocks}
                                            AutocompleteOnChange={this.DocksAutoComplete}
                                            aPICallRequired={true}
                                            defaultValue={this.state.DockName}
                                            PrefixMinLenght={0}
                                            key={this.state.DockName}
                                            label={t('InboundDetails.Dock')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.GetDataBySearch()}>{this.props.t('ExpiryDateReport.Search')} <SearchOutlined /></Button>
                                    <Button onClick={() => this.export()} >{this.props.t('IBSummaryReport.Export')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            {TableData.length ?
                                <>
                                    <Row gutter={16}>
                                        <Col className="Table_Scroll" span={24}>
                                            <Table
                                                rowKey="SNo"
                                                className="table-striped-rows"
                                                columns={this.columns}
                                                dataSource={TableData}
                                                pagination={false}
                                            />
                                        </Col>
                                    </Row>
                                    {
                                        TotalCount < 25 ? "" :
                                            <Pagination
                                                total={TotalCount}
                                                defaultPageSize={this.state.PageSize}
                                                defaultCurrent={this.state.PageIndex}
                                                onChange={this.onChangePagination}
                                                pageSizeOptions={pageSizeOptions}
                                                showSizeChanger
                                            />
                                    }
                                </>
                                :
                                <></>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}
export default withTranslation()(VehicleManagementReport)