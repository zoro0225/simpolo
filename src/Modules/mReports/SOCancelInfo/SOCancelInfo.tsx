import React, { Component } from 'react';
import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Tooltip, Table, Card } from 'antd';
import { SearchOutlined, FileExcelOutlined, PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { withTranslation } from 'react-i18next';
import StickyText from '../../../common/StickyText/StickyText';
import { Content } from 'antd/lib/layout/layout';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { IDetailsProps } from './SOCancelInfoUtils';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { SOCancelStore } from './SOCancelinfoStore.store';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
class SOCancelInfo extends Component <any, IDetailsProps> {
    columns: any = [];
    UserInfo: any;
    DropdownServiceobj:CommonAutoCompleteServices;
    constructor(props: any) {
        super(props);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.state = {
            SONumberDropdownData:[],
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            SONumber:"",
            SOHederID:0
        }

        this.columns = [
            { title: `${this.props.t('SOCancelInfo.SNo')}`, dataIndex: 'SupplierName' },
            { title: `${this.props.t('SOCancelInfo.Tenant')}`, dataIndex: 'SupplierCode' },
             { title: `${this.props.t('SOCancelInfo.SO')}`, dataIndex: 'Account'},
            { title: `${this.props.t('SOCancelInfo.OBD')}`, dataIndex: 'TenantName'},
            { title: `${this.props.t('SOCancelInfo.Cancelled_Invoice')}`, dataIndex: 'TenantCode' },
            { title: `${this.props.t('SOCancelInfo.Cancelled_PGI')}`, dataIndex: 'Supplierstatus' },
           
        ];
    }

    SONumberAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            // this.setState({ AccountID: 0, Account: '', TenantID: 0, TenantName: '', SupplierID: 0, SupplierName: '', sticky_show: false });
        }
        // this.ClearDropdownData();
        let AccountDropdownEntityObject: any = {
            "OutboundID": 0,
            "prefix": prefix,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        const res: any = await this.DropdownServiceobj.GetSONumbersForSO_RPRTService(AccountDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SOHeaderID, value: getData[i].SONumber })
            }
        }
        this.setState({ SONumberDropdownData: tempData });
    }
    onSelectSONumber = (data: any[]) => {
        this.setState({ SOHederID: data[0].key,SONumber: data[0].value ,SONumberDropdownData:[]})
       
    }
    export = async () => {
        // var nameArr = [];
        // var TenantName = "";
        // var SupplierName = ""
        // if (this.state.TenantName !== "") {
        //     nameArr = this.state.TenantName.split('-');
        //     TenantName = nameArr[0];
        // }
        // if (this.state.SupplierName !== "") {
        //     nameArr = this.state.SupplierName.split('-');
        //     SupplierName = nameArr[0];
        // }
        // let SupplierListEntityObject: SupplierListEntityObject = {
        //     SupplierCode: "",
        //     TenantName: TenantName,
        //     SupplierName: SupplierName,
        //     TenantID: this.state.TenantID,
        //     AccountID_New: this.UserInfo.AccountID,
        //     UserTypeID: this.UserInfo.UserTypeID,
        //     TenantID_New: this.UserInfo.TenantID,
        //     LoginAccountId: this.UserInfo.AccountID,
        //     LoginUserId: this.UserInfo.UserID,
        //     LoginTanentId: this.UserInfo.TenantID
        // };
        // const res: any = await SupplierListStoreCreation.SupplierListExportStore(SupplierListEntityObject);
        // if (res.length) {
        //     const workSheet = XLSX.utils.json_to_sheet(res);
        //     const workBook = XLSX.utils.book_new();
        //     var len = Object.keys(res[0]).length + 65;
        //     for (let i = 65; i < len; i++) {
        //         workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
        //     }
        //     workSheet['!cols'] = [{ width: 30 }, { width: 15 }, { width: 15 }, { width: 15 }];
        //     XLSX.utils.book_append_sheet(workBook, workSheet, "Supplier");
        //     XLSX.write(workBook, { bookType: "xlsx", type: "binary" });
        //     XLSX.writeFile(workBook, "SupplierListExcel.xlsx");
        // }
        // else {
        //     this.stickyText(true, 'error', 'Error', `${this.props.t('SupplierList_StickyMsg.No_data_to_export')}`)
        //     this.componentDidMount();
        // }
    }
    getListBySearch = async () => {
        // if (this.state.SONumber !== "")
         if (this.state.SONumber === undefined || this.state.SONumber === null || this.state.SONumber === "")  {
            // this.stickyText(true, 'error', 'Error', "please Select SOnumber"`)
            }
       
        let SupplierListEntityObject: any ={
            "tenantId": this.UserInfo.TenantID,
            "pageIndex": 0,
            "pageSize": 0,
            "isExcel": 0,
            "sohid":this.state.SOHederID
          };
          SOCancelStore.Get_SOcancelnfoStore(SupplierListEntityObject);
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
    async componentDidMount() {
        document.title = "FalconWMS - SO Cancel Info";
    }
    render() {
        const { t } = this.props;
        const { ReceiptPending }=  SOCancelStore
        return (
            <div>
                 <Content>
                    <div className="site-layout-background layout_height">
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
                            <Col className="gutter-row" span={12}>
                                   
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SONumberDropdownData}
                                            onValueSelect={this.onSelectSONumber}
                                            defaultValue={this.state.SONumber}
                                            AutocompleteOnChange={this.SONumberAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.SONumber}
                                            label={t('SOCancelInfo.SO_Number')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                               
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.getListBySearch()}>{t('SOCancelInfo.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()} >{t('SOCancelInfo.Export')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            <Row>
                                <Col span={24}>
                                    <Table
                                        className="table-striped-rows"
                                        rowKey="UniqueID"
                                        columns={this.columns}
                                        dataSource={ReceiptPending}
                                        pagination={{
                                           // pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                           // hideOnSinglePage: SupplierListData !== undefined ? SupplierListData.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}

export default withTranslation()(SOCancelInfo);