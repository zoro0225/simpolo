import { Row, Col, Layout, Button, Table, Select, Card } from 'antd'
import { SearchOutlined, FileExcelOutlined, CalendarOutlined } from '@ant-design/icons';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import React from 'react';
import { IKeyValueData } from '../../TPL/AccountList/AccountListUtils';
import { Service } from '../../../common/axiosSetup';
import StickyText from '../../../common/StickyText/StickyText';
import { SkipLogReturnsStoreCreation } from '../../mReports/SkipLog/SkipLogStore.store'
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from "xlsx-color";
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { observer } from 'mobx-react';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;
const { Option } = Select

interface ISkipLogs {
    TenantName: string;
    TenantID: number;
    AccountDropdownData: IKeyValueData[],
    SKUDropdownData: IKeyValueData[],
    sticky_show: boolean
    sticky_type: string
    sticky_title: string
    sticky_message: string
    CategoryID: number
    FromDate: string
    ToDate: string
    MCode: string
    MaterialMasterID: number,
    selKeys:any,
    SelecteRowsValues:any,
}
@observer
class SkipLog extends React.Component<any, ISkipLogs> {
    columns: any = [];
    data: any = [];
    TenantListEntityObject: any = [];
    LoadMaterialsEntityObject: any = [];
    SkipLogServiceEntityObj: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    Service: Service;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            AccountDropdownData: [],
            SKUDropdownData: [],
            TenantName: '',
            TenantID: 0,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            CategoryID: 0,
            FromDate: '',
            ToDate: '',
            MCode: '',
            MaterialMasterID: 0,
            selKeys: [],
            SelecteRowsValues:[],
        }
        this.columns = [
            {
                title: `${this.props.t('SkipLog.User')}`,
                dataIndex: '',
                render: (text: any, record: any, index: any) =>
                <span>{record.FirstName + " " + record.LastName}</span>
            },
            {
                title: `${this.props.t('SkipLog.Reference_Number')}`,
                dataIndex: 'RefNo',
            },
            {
                title: `${this.props.t('SkipLog.SKU')}`,
                dataIndex: 'Mcode',
            },
            {
                title: `${this.props.t('SkipLog.Description')}`,
                dataIndex: 'MDescription',
            },
            {
                title: `${this.props.t('SkipLog.Location')}`,
                dataIndex: 'Location',
            },
            {
                title: `${this.props.t('SkipLog.Skip_Qty')}`,
                dataIndex: 'SkipQuantity',
            },
            {
                title: "Skip Reason",
                dataIndex: 'Reason',
            },
            {
                title: `${this.props.t('SkipLog.Created_On')}`,
                dataIndex: 'CreatedOn',
            },
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            AccountDropdownData: [],
            SKUDropdownData: [],
        })
    }
    export = async () => {
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.CategoryID === undefined || this.state.CategoryID === null || this.state.CategoryID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select skiplog type");
            return false;
        }
        this.SkipLogServiceEntityObj = {
            "TenantID": this.state.TenantID,
            "MaterialID": this.state.MaterialMasterID,
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "IsForExcel": 1,
            "Type": this.state.CategoryID === 0 || this.state.CategoryID === 2 ? "obd" : this.state.CategoryID.toString()
        }
        const res: any = await SkipLogReturnsStoreCreation.SkipLogDataExport(this.SkipLogServiceEntityObj);


        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 18 }, { width: 13 }, { width: 20 }, { width: 15 }, { width: 10 }, { width: 18 }, { width: 15 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            //    let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "SkipLog.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.No_data_to_export'));
            this.componentDidMount();
        }
    }
    SkipLogTenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                TenantID: 0, TenantName: '', MaterialMasterID: 0, MCode: ''
            })
        }
        this.ClearDropdownData();
        this.TenantListEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "TenantID": this.UserInfo.TenantID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.SiteListDropdownService(this.TenantListEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ AccountDropdownData: tempData })
    }
    onSelectSkipLogTenantMaterial = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    SkipLogPartAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ MaterialMasterID: 0, MCode: '' })
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        this.ClearDropdownData();
        this.LoadMaterialsEntityObject = {
            "TenantID": this.state.TenantID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetCC_MaterialsDropDownService(this.LoadMaterialsEntityObject);
        const getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.No_data_found'));
            return false;
        }
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUDropdownData: tempData })
    }
    onSelectSkipLogTenantPart = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData();
    }
    Selectcategory(e: any) {
        var val = Number(e);
        this.setState({ CategoryID: val, sticky_show: false })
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
    async ViewReports() {
         
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.CategoryID === undefined || this.state.CategoryID === null || this.state.CategoryID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select skiplog type");
            return false;
        }
         
        this.SkipLogServiceEntityObj = {
            "TenantID": this.state.TenantID,
            "MaterialMasterID": this.state.MaterialMasterID,
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "IsForExcel": 0,
            "Type": this.state.CategoryID === 0 || this.state.CategoryID === 2 ? "obd" : this.state.CategoryID.toString()
        }
        const res: any = await SkipLogReturnsStoreCreation.GetSkipLogDataStore(this.SkipLogServiceEntityObj);
        if (res.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.No_data_found'));
        }
    }
    ViewReports2() {
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.Please_Select_Tenant'));
            return false;
        }
    }
    rowSelection = {
        onChange: (selectedRowKeys: React.Key[], selectedRows: any[]) => {
            if (selectedRowKeys.length === 0) {
                this.setState({ selKeys: [], SelecteRowsValues: [], sticky_show: false })
            }
            else {
                this.setState({ SelecteRowsValues: selectedRows, selKeys: selectedRowKeys, sticky_show: false })
            }
        },
    }
    
    
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value,sticky_show:false })
    }

    ClearSkipLog = async () => {
        const TempSkipLogReturns = SkipLogReturnsStoreCreation.SkipLogReturns
        let length = this.state.selKeys.length
        const tempdata: any = []
        for (let i = 0; i < length; i++){
            let index = TempSkipLogReturns.findIndex((item: any) => item.SNo === this.state.selKeys[i])
            tempdata.push({
                "materialID": TempSkipLogReturns[index].MaterialMasterId,
                "locationId": TempSkipLogReturns[index].LocationId,
                "skipQuantity": TempSkipLogReturns[index].SkipQuantity
            })
        }
        let ClearSkipLogEntityObject = {
            "type": this.state.CategoryID === 0 || this.state.CategoryID === 2 ? "obd" : this.state.CategoryID.toString(),
            "items": tempdata
        }
        const res: any = await SkipLogReturnsStoreCreation.ClearSkipLogData(ClearSkipLogEntityObject);
        if (res === "1") {
            this.stickyText(true, 'success', 'Success', 'Successfully cleared from skip log');
        }
        else {
            this.stickyText(true, 'warning', 'Warning', 'Error while clearing skip log');
        }
    }
    componentDidMount() {
        document.title = "FalconWMS - Skip Log";
        SkipLogReturnsStoreCreation.ClearStore()
    }
    render() {
        const { SkipLogReturns } = SkipLogReturnsStoreCreation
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
                                            options={this.state.AccountDropdownData}
                                            onValueSelect={this.onSelectSkipLogTenantMaterial}
                                            AutocompleteOnChange={this.SkipLogTenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.TenantName}
                                            key={this.state.TenantName}
                                            label={this.props.t('SkipLog.Tenant')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex" onClick={() => this.ViewReports2()}>
                                        <Select
                                            showSearch
                                            style={{ fontSize: 11 }}
                                            // defaultValue="Select Category"
                                            optionFilterProp="children"
                                            onChange={(event) => this.Selectcategory(event)}
                                        >
                                            <Option value="1">{this.props.t('SkipLog.Putaway')}</Option>
                                            <Option value="2">{this.props.t('SkipLog.Outbound')}</Option>
                                        </Select>
                                        <label className="required-label-dropdown-label">{this.props.t('SkipLog.SkipLog_Type')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SKUDropdownData}
                                            onValueSelect={this.onSelectSkipLogTenantPart}
                                            AutocompleteOnChange={this.SkipLogPartAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.MCode}
                                            key={this.state.MCode}
                                            label={this.props.t('SkipLog.SKU')}
                                        /><SearchOutlined className="Icon_Align" />
                                      
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="FromDate"
                                            max={this.state.ToDate === "" ? new Date().toISOString().split('T')[0] : this.state.ToDate}
                                            defaultValue={this.state.FromDate} onChange={this.handleChange} />
                                        <label>{this.props.t('SkipLog.From_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="ToDate"
                                            min={this.state.FromDate}
                                            max={new Date().toISOString().split('T')[0]}
                                            defaultValue={this.state.ToDate} onChange={this.handleChange} />
                                        <label>{this.props.t('SkipLog.To_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={18}>
                                    <Button onClick={() => this.ViewReports()}>{this.props.t('SkipLog.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{this.props.t('SkipLog.Export')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            {SkipLogReturns.length <= 0 ? <></> :
                                <>
                                    <Row gutter={16}>
                                        <Col span={24}>
                                            <Table
                                                rowKey="SNo"
                                                columns={this.columns}
                                                className="Table_Scroll table-striped-rows"
                                                dataSource={SkipLogReturns}
                                                rowSelection={{
                                                    selections: true,
                                                    selectedRowKeys: this.state.selKeys,
                                                    ...this.rowSelection,
                                                }}
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: SkipLogReturns !== undefined ? SkipLogReturns.length <= 25 ? true : false : true
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col className='gutter-row button-alignment' span={24}>
                                            <Button onClick={this.ClearSkipLog}>
                                                Clear Skip Log
                                            </Button>
                                        </Col>
                                    </Row>
                                </>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(SkipLog);