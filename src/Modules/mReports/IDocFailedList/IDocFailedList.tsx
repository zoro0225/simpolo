import { Row, Col, Layout, Button, Table, Checkbox, Select, Card } from 'antd'
import { SearchOutlined, FileExcelOutlined, CalendarOutlined } from '@ant-design/icons';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import React from 'react';
import { IKeyValueData } from '../../TPL/AccountList/AccountListUtils';
import { Service } from '../../../common/axiosSetup';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from "xlsx-color";
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { observer } from 'mobx-react';
import { withTranslation } from 'react-i18next';
import { IDocFailedListStoreCreation } from './IDocFailedListStore.store';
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
    CategoryID: string
    CreatedDate: string
    MCode: string
    MaterialMasterID: number
    DocumentTypeID:number
    DocumentType:string
    DocumentTypeDropdownData:IKeyValueData[]
}
@observer
class IDocFailedList extends React.Component<any, ISkipLogs> {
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
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.handleChange = this.handleChange.bind(this);
        this.Service = new Service();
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
            CategoryID: "Select Document Type",
            CreatedDate: '',
            MCode: '',
            MaterialMasterID: 0,
            DocumentTypeID: 0,
            DocumentType: "",
            DocumentTypeDropdownData:[]
        }
        this.columns = [
            { title: `${this.props.t('IDocFailedList.S_No')}`, render: (text: any, record: any, index:any)=>(index+1)},
            // { title: `${this.props.t('IDocFailedList.Client')}`, dataIndex: 'CLIENT'},
            // { title: `${this.props.t('IDocFailedList.QDOC_Name')}`, dataIndex: 'IdocName'},
            // { title: `${this.props.t('IDocFailedList.QDOC_No')}`, dataIndex: 'IDocNo'},
            { title: `${this.props.t('IDocFailedList.RefNo')}`, dataIndex: 'RefNumber'},
            // { title: `${this.props.t('IDocFailedList.Type')}`, dataIndex: 'Type'},
            { title: `${this.props.t('IDocFailedList.Reason')}`, dataIndex: 'ReasonForFail', render: (text: any) => <span className='ReasonColumn'>{text}</span> },
            { title: `${this.props.t('IDocFailedList.Document_Type')}`, dataIndex: 'DocumentType'},
            { title: `${this.props.t('IDocFailedList.Created_Date')}`, dataIndex: 'CreatedOn'},
            {
                title: 'Action', render: (text: any, record: any, index: any) =>
                    <Button onClick={() => this.ActiveFailedIDoc(record)}>
                        Active
                    </Button>,
                align:'center'
            }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            AccountDropdownData: [],
            DocumentTypeDropdownData:[],
            SKUDropdownData: [],
        })
    }
    ActiveFailedIDoc = async (record: any) => {
        let ActiveFailedIDocEntityObj = {
            "Id": record.Id,
            "Referencenumber":record.RefNumber
        }
        const res: any = await IDocFailedListStoreCreation.ActiveFailedIDoc(ActiveFailedIDocEntityObj);
        if (res) {
            this.stickyText(true, 'success', 'Success', "Idoc activated successfully");
            setTimeout(() => {
                this.ViewReports()
            },3000)
        }
        else {
            this.stickyText(true, 'warning', 'Warning', "Error while activating.");
        }
    }
    export = async () => {
        if (this.state.MaterialMasterID === undefined || this.state.MaterialMasterID === null || this.state.MaterialMasterID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.Please_Select_SKU'));
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        this.SkipLogServiceEntityObj = {
            "TenantID": this.state.TenantID,
            "MaterialID": this.state.MaterialMasterID,
            "IsForExcel": 1,
            // "Type": this.state.CategoryID === 0 || this.state.CategoryID === 2 ? "obd" : this.state.CategoryID
        }
        const res: any = await IDocFailedListStoreCreation.SkipLogDataExport(this.SkipLogServiceEntityObj);
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 15 }, { width: 13 }, { width: 8 }, { width: 8 }, { width: 8 }, { width: 8 }];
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
    DocumentTypeAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ DocumentTypeID: 0, DocumentType: '' })
        }
        this.ClearDropdownData();
        let IDocDocumentTypeObject = {
            "prefix": prefix,
            "AccountID": this.UserInfo.AccountID
        }
        const res: any = await this.DropdownServiceobj.GetIDocDocumentTypeService(IDocDocumentTypeObject);
        const getData = JSON.parse(res.data.result).Table;
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.No_data_found'));
            return false;
        }
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: i+1, value: getData[i].ApiType })
            }
        }
        this.setState({ DocumentTypeDropdownData: tempData })
    }
    onSelectDocumentType = (data: IKeyValueData[]) => {
        this.setState({ DocumentTypeID: data[0].key, DocumentType: data[0].value })
        this.ClearDropdownData();
    }
    SkipLogPartAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ MaterialMasterID: 0, MCode: '' })
        }
        if (this.state.DocumentType === "" || this.state.DocumentType === undefined || this.state.DocumentType === null) {
            this.stickyText(true, 'warning', 'Warning', "Please select document type");
            return false;
        }
        this.ClearDropdownData();
        this.LoadMaterialsEntityObject = {
            "prefix": prefix,
            "IdocName": this.state.DocumentType
        }
        const res: any = await this.DropdownServiceobj.getLoadMaterialsService(this.LoadMaterialsEntityObject);
        const getData = JSON.parse(res.data.result).Table;
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.No_data_found'));
            return false;
        }
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].RefNumber, value: getData[i].RefNumber })
            }
        }
        this.setState({ SKUDropdownData: tempData })
    }
    onSelectSkipLogTenantPart = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData();
    }
    Selectcategory(e: any) {
        this.setState({ CategoryID: e,MaterialMasterID:0,MCode:"",SKUDropdownData:[], sticky_show: false })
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
        // if (this.state.CategoryID === "" || this.state.CategoryID === "Select Document Type") {
        //     this.stickyText(true, 'warning', 'Warning', "Please select Document type");
        //     return false;
        // } 
        if (this.state.DocumentType === "" || this.state.DocumentType === undefined || this.state.DocumentType === null) {
            this.stickyText(true, 'warning', 'Warning', "Please select document type");
            return false;
        }
        let IDockFailedListEntityObj = {
            "date": this.state.CreatedDate,
            "referencenumber": this.state.MCode,
            "documentType": this.state.DocumentType
        }
        const res: any = await IDocFailedListStoreCreation.GetSkipLogDataStore(IDockFailedListEntityObj);
        if (res.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SkipLog_StickyMsg.No_data_found'));
        }
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value,sticky_show:false })
    }
    componentDidMount() {
        document.title = "FalconWMS - IDoc Failed List";
        IDocFailedListStoreCreation.ClearStore()
    }
    render() {
        const { SkipLogReturns } = IDocFailedListStoreCreation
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
                                        {/* <Select
                                            showSearch
                                            style={{ fontSize: 11 }}
                                            value={this.state.CategoryID}
                                            optionFilterProp="children"
                                            onChange={(event) => this.Selectcategory(event)}
                                            getPopupContainer={(trigger: any) => trigger.parentElement}
                                        >
                                            <Option value="Select Document Type">Please select Document type</Option>
                                            <Option value="OBDELVRY">OBDELVRY</Option>
                                            <Option value="IBDELVRY">IBDELVRY</Option>
                                            <Option value="MATMAS">MATMAS</Option>
                                        </Select>
                                        <label className="required-label-dropdown-label">{this.props.t('IDocFailedList.Select_Document_Type')}</label> */}
                                        <Autocomplete
                                            options={this.state.DocumentTypeDropdownData}
                                            onValueSelect={this.onSelectDocumentType}
                                            AutocompleteOnChange={this.DocumentTypeAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.DocumentType}
                                            key={this.state.DocumentType}
                                            label={this.props.t('IDocFailedList.Document_Type')}
                                        /><SearchOutlined className="Icon_Align" />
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
                                            label={this.props.t('IDocFailedList.RefNo')}
                                        /><SearchOutlined className="Icon_Align" />
                                        {/* <span className="required-label"></span> */}
                                    </div>
                                </Col>
                                
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date" name='CreatedDate' max={new Date().toISOString().split('T')[0]} onChange={this.handleChange}/>
                                        <label className="required-label-dropdown-label">{this.props.t('IDocFailedList.Created_Date')}</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.ViewReports()}>{this.props.t('IDocFailedList.Search')}<SearchOutlined /></Button>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24}>
                                    <Table
                                        rowKey="UniqueID"
                                        columns={this.columns}
                                        className="Table_Scroll table-striped-rows"
                                        dataSource={SkipLogReturns}
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: SkipLogReturns !== undefined ? SkipLogReturns.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(IDocFailedList);