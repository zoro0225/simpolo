import { Layout, Row, Col, Button, Table, Pagination, Card } from 'antd';
import { SearchOutlined, FileExcelOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React from 'react';
import { IExpiredMaterialType, IKeyValueData } from './ExpiredMaterialListNewUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { GetExpMaterialListNewStore } from './ExpiredMaterialListNewStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from 'xlsx-color';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { GetExpMaterialListEntityObject } from './ExpiredMaterialListNewUtils';
import { withTranslation } from 'react-i18next';


const { Content } = Layout;

@observer
class ExpiredMaterialListNew extends React.Component<any, IExpiredMaterialType> {
    columns: any = [];
    data: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    dropdownData: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData :[],
            TenantDropdownData :[],
            SKUDropdownData :[],
            WHCode: '',
            UserId: 0,
            visible: false,
            WarehouseID: 0,
            TenantID: 0,
            TenantCode: '',
            MCode: '',
            MaterialMasterID: 0,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            TotalCount: 0,
            PageSize: 25,
            PageIndex: 1
        }
        this.columns = [
            { title: "Part No", dataIndex: 'MCode', },
            { title: `${this.props.t('ExpiredMaterialList.Tenant')}`, dataIndex: 'TenantName', },
            { title: `${this.props.t('ExpiredMaterialList.Material_Type')}`, dataIndex: 'MType', },
            { title: `${this.props.t('ExpiredMaterialList.Location')}`, dataIndex: 'Location', },
            { title: `${this.props.t('ExpiredMaterialList.Available_Qty')}`, dataIndex: 'AvailableQty',align:'right' },
            { title: `${this.props.t('ExpiredMaterialList.UoM_Qty')}` , dataIndex: 'UoM', textAlign: 'center' },
            { title: `${this.props.t('ExpiredMaterialList.Discrepancy')}`, dataIndex: 'HasDiscrepancy',align:'right' },
            { title: `${this.props.t('ExpiredMaterialList.Expired_On')}`, dataIndex: 'ExpiredOn', },
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show:false, 
    WHDropdownData :[],
    TenantDropdownData :[],
    SKUDropdownData :[]
        })
    }
    export = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ExpiredMaterialList_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        // if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
        //     this.stickyText(true, 'warning', 'Warning', this.props.t('ExpiredMaterialList_StickyMsg.Please_Select_Tenant'));
        //     return false;
        // }
        let GetExpMaterialListEntityObject: any = {
            AccountID: this.UserInfo.AccountID,
            TenantID: this.state.TenantID,
            materialMasterID: this.state.MaterialMasterID,
            Warehouseid: this.state.WarehouseID,
            IsExport: 0,
            NoofRecords: 1000000,
            PageNo: 1,
        }
        const res: any = await GetExpMaterialListNewStore.ExpMaterialListExportStore(GetExpMaterialListEntityObject)
        if (res.length) {
        const workSheet = XLSX.utils.json_to_sheet(res);
        const workBook = XLSX.utils.book_new()
        var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
              workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
        workSheet['!cols'] = [{ width: 15 }, { width: 25 }, { width: 15 }, { width: 15 }, { width: 20 }, { width: 16 },
        { width: 12 }, { width: 14 }, { width: 12 }, { width: 14 }, { width: 18 }];
        XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
        //Buffer
        //   1------ let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
        //Binary string
        XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
        //Download
        XLSX.writeFile(workBook, "ExpiredMaterialListNew.xlsx")
    }
    else {
        this.stickyText(true, 'warning', 'Warning', this.props.t('ExpiredMaterialList_StickyMsg.No_data_to_export'));
        this.componentDidMount();
    }
}
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseID: 0, WHCode: ''})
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
        this.setState({ WHDropdownData : tempData })
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantCode: '' })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ExpiredMaterialList_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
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
        this.setState({ TenantDropdownData : tempData })
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
        this.ClearDropdownData();
    }
    MaterialAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ MaterialMasterID: 0, MCode: '' })
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ExpiredMaterialList_StickyMsg.Please_Select_Tenant'));
            return false;
        }

        let MaterialWithTenantEntityObject: any = {
            TenantID: (this.state.TenantID).toString(),
            prefix: prefix,
        }
        const res: any = await this.DropdownServiceobj.GetMCodeforExpiredMaterial_RPRTDropdownService(MaterialWithTenantEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUDropdownData : tempData, sticky_show: false })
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
    onChangePagination = async (page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        this.setState({PageIndex:page})
        let GetExpMaterialListEntityObject: GetExpMaterialListEntityObject = {
            AccountID_New: this.UserInfo.AccountID,
            TenantID_New: this.state.TenantID,
            mmiD: this.state.MaterialMasterID,
            Warehouseid: this.state.WarehouseID,
            IsExport: 0,
            NoofRecords: PageSize,
            PageNo: page,
        }
        const ExpiredMaterialList: any = await GetExpMaterialListNewStore.GetExpMaterialListStore(GetExpMaterialListEntityObject)
        if (ExpiredMaterialList) {
        }
    };
    async ExpiredMaterialList() {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ExpiredMaterialList_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        let GetExpMaterialListEntityObject: any = {
            AccountID: this.UserInfo.AccountID,
            TenantID: this.state.TenantID,
            materialMasterID: this.state.MaterialMasterID,
            Warehouseid: this.state.WarehouseID,
            IsExport: 0,
            NoofRecords: this.state.PageSize,
            PageNo: this.state.PageIndex,
        }
        const ExpiredMaterialList: any = await GetExpMaterialListNewStore.GetExpMaterialListStore(GetExpMaterialListEntityObject)
         
        if (ExpiredMaterialList.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('ExpiredMaterialList_StickyMsg.No_Data_Found'));
            this.setState({ TotalCount: 0 })
            return false;
        }
        else {
            this.setState({ TotalCount: ExpiredMaterialList[0].TotalRecords, sticky_show: false })
        }
    }
    componentDidMount() {
        document.title = "FalconWMS - Expierd SKU List";
        GetExpMaterialListNewStore.ClearStore();
    }
    public render() {
        const { ExpiredMaterialList } = GetExpMaterialListNewStore;
        const { TotalCount } = this.state;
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
                                        options={this.state.WHDropdownData }
                                        onValueSelect={this.onSelectWarehouse}
                                        AutocompleteOnChange={this.WarehouseAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.WHCode}
                                        key={this.state.WHCode}
                                        label={this.props.t('ExpiredMaterialList.Warehouse')} />
                                    <span className="required-label"></span>
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.TenantDropdownData }
                                        onValueSelect={this.onSelectTenant}
                                        AutocompleteOnChange={this.TenantAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.TenantCode}
                                        key={this.state.TenantCode}
                                        label={this.props.t('ExpiredMaterialList.Tenant')} />
                                        {/* <span className="required-label"></span> */}
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.SKUDropdownData }
                                        onValueSelect={this.onSelectMaterial}
                                        AutocompleteOnChange={this.MaterialAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        defaultValue={this.state.MCode}
                                        key={this.state.MCode}
                                        label={this.props.t('ExpiredMaterialList.SKU')} />
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row button-alignment" span={6}>
                                <Button onClick={() => this.ExpiredMaterialList()}>{this.props.t('ExpiredMaterialList.Search')}<SearchOutlined /></Button>
                                <Button onClick={() => this.export()}>{this.props.t('ExpiredMaterialList.Export')}<FileExcelOutlined /></Button>
                            </Col>
                        </Row>
                        {ExpiredMaterialList.length <= 0 ? <></> :
                            <>
                                <Row>
                                    <Col span={24}>
                                        <Table
                                            rowKey="UniqueID"
                                            className="table-striped-rows"
                                            columns={this.columns}
                                            dataSource={ExpiredMaterialList}
                                            pagination={false}
                                        />
                                    </Col>
                                </Row>
                            </>
                        }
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
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}

export default withTranslation()(ExpiredMaterialListNew);