import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Table, Spin, Card } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React from 'react';
import StickyText from '../../../common/StickyText/StickyText';
import ImportExcel from '../../../common/ImportExcel/ImportExcel';
import { Service } from '../../../common/axiosSetup';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { StockAdjustmentService } from '../StockAdjustment/StockAdjustmentService.service';
import { AesEncryption } from '../../../common/EncryptionDecryption/EncDec';
const { Content } = Layout;

interface IStockAdjustmentImport {
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    textDisable: boolean,
    spin_loading: boolean,
    CCM_TRN_CycleCount_ID:number,
    TenantCode:string,
    TenantID:number
}

@observer
class StockAdjustmentImport extends React.Component<any, IStockAdjustmentImport> {
    columns: any = [];
    data: any = [];
    Service: Service;
    GetPONumberEntityObject: any = [];
    IntiateStockEntityObject: any = [];
    GetMaterialListEntityObject: any = [];
    GetSerialCountEntityObject: any = [];
    StockAdjustmentServiceobj: StockAdjustmentService;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.StockAdjustmentServiceobj = new StockAdjustmentService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            textDisable: false,
            spin_loading: false,
            CCM_TRN_CycleCount_ID:0,
            TenantCode:'',
            TenantID:0
        }
        this.columns = [
            { title: `${this.props.t('StockAdjustmentImport.Location')}`, dataIndex: 'Location' },
            { title: `${this.props.t('StockAdjustmentImport.pallet')}`, dataIndex: 'pallet' },
            { title: `${this.props.t('StockAdjustmentImport.SKU')}`, dataIndex: 'SKU' },
            { title: `${this.props.t('StockAdjustmentImport.SKUDescription')}`, dataIndex: 'SKUDescription' },
            { title: `${this.props.t('StockAdjustmentImport.SLoc')}`, dataIndex: 'SLoc' },
            { title: `${this.props.t('StockAdjustmentImport.MRP')}`, dataIndex: 'MRP' },
            { title: `${this.props.t('StockAdjustmentImport.Project_Ref_No')}`, dataIndex: 'ProjectRefNo' },
            { title: `${this.props.t('StockAdjustmentImport.Mfg_Date')}`, dataIndex: 'MfgDate' },
            { title: `${this.props.t('StockAdjustmentImport.Exp_Date')}`, dataIndex: 'ExpDate' },
            { title: `${this.props.t('StockAdjustmentImport.Batch_No')}`, dataIndex: 'BatchNo' },
            { title: `${this.props.t('StockAdjustmentImport.Serial_No')}`, dataIndex: 'SerialNo' },
            { title: `${this.props.t('StockAdjustmentImport.LogicalQty')}`, dataIndex: 'LogicalQty' },
            { title: `${this.props.t('StockAdjustmentImport.PhysicalQty')}`, dataIndex: 'PhysicalQty' },
            { title: `${this.props.t('StockAdjustmentImport.ActivityTimestamp')}`, dataIndex: 'ActivityTimestamp' },
            { title: `${this.props.t('StockAdjustmentImport.UserName')}`, dataIndex: 'UserName' },
            { title: `${this.props.t('StockAdjustmentImport.HUSize')}`, dataIndex: 'HUSize' },
            { title: `${this.props.t('StockAdjustmentImport.HUNo')}`, dataIndex: 'HUNo' }
        ];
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
        if (sheetName !== "CycleCountReport") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('StockAdjustmentImport_StickyMsg.Please_Uplaod_Valid_Excel')}`);
            return false;
        }
        if (data.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('StockAdjustmentImport_StickyMsg.Please_Enter_Valid_Data')}`);
            return false;
        }
        this.data = data;
        this.setState({ sticky_show: false })
        this.forceUpdate();
    }
    pagereload = () => {
        setTimeout(() => {
            window.location.reload();
        }, 2000)
    }
    CreateStockAdjustment = async () => {         
        var getData = [];
        if (!this.data) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('StockAdjustmentImport_StickyMsg.Please_upload_excel')}`);
            this.pagereload();
            return false;
        }
        if (this.data[0].Location === undefined) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('StockAdjustmentImport_StickyMsg.Please_Enter_Location')}`);
            this.pagereload();
            return false;
        }         
        var rowIndex = 0;
        for (const element of this.data) {
            rowIndex += 1;
            var MfgDate, Expdate;
            var MfgDateArray, ExpdateArray=[];//ActivityTimestampArray=[];
            if (element.Location === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('StockAdjustmentImport_StickyMsg.Please_Enter_Location_at_row_number')}` + rowIndex);
                this.pagereload();
                return false;
            }
            if (element.pallet === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('StockAdjustmentImport_StickyMsg.Please_Enter_Pallet_at_row_number')}` + rowIndex);
                this.pagereload();
                return false;
            }
            if (element.SKU === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('StockAdjustmentImport_StickyMsg.Please_Enter_SKU_at_row_number')}` + rowIndex);
                this.pagereload();
                return false;
            }
            if (element.SKUDescription === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('StockAdjustmentImport_StickyMsg.Please_Enter_SKU_Description_at_row_number')}` + rowIndex);
                this.pagereload();
                return false;
            }            
            if (element['MfgDate(DD-MMM-YYYY)'] !== undefined) {
                const res: any = DateFormatStoreCreation.checkDateFormat2(element['MfgDate(DD-MMM-YYYY)'])
                if (res === false) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('StockAdjustmentImport_StickyMsg.Please_Enter_Valid_Mfg_Date_at_row_number')}` + rowIndex);
                    this.pagereload();
                    return false;
                }
                else {
                    var date2 = element['MfgDate(DD-MMM-YYYY)']
                    if(date2){
                        MfgDateArray = date2.split("-");
                        MfgDate = MfgDateArray[1] + '-' + MfgDateArray[0] + '-' + MfgDateArray[2]
                    }
                }
            }
            if (element['ExpDate(DD-MMM-YYYY)'] !== undefined) {
                const res: any = DateFormatStoreCreation.checkDateFormat2(element['ExpDate(DD-MMM-YYYY)'])
                if (res === false) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('StockAdjustmentImport_StickyMsg.Please_Enter_Valid_Exp_Date_at_row_number')}` + rowIndex);
                    this.pagereload();
                    return false;
                }
                else {
                    var date3 = element['ExpDate(DD-MMM-YYYY)']
                    if(date3){
                        ExpdateArray = date3.split("-");
                        Expdate = ExpdateArray[1] + '-' + ExpdateArray[0] + '-' + ExpdateArray[2]
                    }
                }
            }            
            getData.push({
                "CCM_TRN_CycleCount_ID":element.CCM_TRN_CycleCount_ID,
                "TenantCode":element.TenantCode,
                "TenantID":element.TenantID,
                "CartonCode": element.pallet,
                "Location": element.Location,
                "LogicalQuantity":Number(element.LogicalQty),
                "MCode": element.SKU,
                "PhysicalQuantity": Number(element.PhysicalQty),
                "BatchNo":element.BatchNo === undefined ? null: element.BatchNo,
                "MRP":element.MRP,
                "ProjRefNo": element.ProjRefNo === undefined ? null : element.ProjRefNo,
                "MfgDate": element['MfgDate(DD-MMM-YYYY)'] === undefined ? null : MfgDate,
                "ExpDate": element['ExpDate(DD-MMM-YYYY)'] === undefined ? null : Expdate,
                "SerialNo": element.SerialNo === undefined ? null : element.SerialNo,
                "SLoc": element.SLoc
            })
        }
        var encryptedText = AesEncryption.encrypt(getData);
        this.IntiateStockEntityObject = {
            "CCM_TRN_CycleCount_ID": getData[0].CCM_TRN_CycleCount_ID,
            "DataJSON": encryptedText,
            TenantCode: getData[0].TenantCode,
            TenantID: getData[0].TenantID,
            "UserId": this.UserInfo.UserID,
        }
        const res: any = await this.StockAdjustmentServiceobj.IntiateStockService(this.IntiateStockEntityObject);
        if (res.status === 200) {
            var GetData = [];
            GetData = JSON.parse(res.data.entityObject.result);
            var ID = Number(GetData.Table[0].N);
            if (ID === 1) {
                this.stickyText(true, 'success', 'Success', this.props.t('StockAdjustmentImport_StickyMsg.StockAdjusment_Successfully_Completed'));
                 setTimeout(() => {
                     this.componentDidMount();
                 }, 3000)
                 return false;
            }
            if (ID === 5){
                this.stickyText(true, 'error', 'Error', this.props.t('StockAdjustmentImport_StickyMsg.Not_Created_Please_contact_Inventrax'));
                this.componentDidMount();
                return false;
            }
            if (ID === 6){
                this.stickyText(true, 'warning', 'Warning', this.props.t('StockAdjustmentImport_StickyMsg.Not_Created'));
                this.componentDidMount();
                return false;
            }
            if (ID === 4){
                this.stickyText(true, 'warning', 'Warning', this.props.t('StockAdjustmentImport_StickyMsg.Stock_is_not_avaiable_in_Bin_Location'));
                this.componentDidMount();
                return false;
            }
            if (ID === 3){
                this.stickyText(true, 'warning', 'Warning', this.props.t('StockAdjustmentImport_StickyMsg.Tenant_Data_not_available'));
                this.componentDidMount();
                return false;
            }
            else {
                this.stickyText(true, 'error', 'Error', this.props.t('StockAdjustmentImport_StickyMsg.Error'));
                this.componentDidMount();
            }
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
        }
    }
    componentDidMount() {
        document.title = "FalconWMS - Inbound Import";
        this.data = [];
        this.setState({ sticky_show: false })
    }

    public render() {
        const { t } = this.props;
        return (
            <Spin spinning={this.state.spin_loading}>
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
                                <Col className="gutter-row" span={10}>
                                </Col>
                                <Col className="gutter-row button-alignment" span={14}>
                                    <ImportExcel sendData={this.getExcelData} textDisable={this.state.textDisable} btnText={t('StockAdjustmentImport.Stock_Adjusment_Import')} />
                                </Col>
                            </Row>
                            {this.data.length <= 0 ? <></> :
                                <>
                                    <Row>
                                        <Col span={24} className='Table_Scroll'>
                                            <Table
                                                rowKey="UniqueID"
                                                className="table-striped-rows"
                                                columns={this.columns}
                                                dataSource={this.data}
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: this.data !== undefined ? this.data.length <= 25 ? true : false : true
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col className="gutter-row button-alignment" span={24}>
                                            <Button onClick={() => this.CreateStockAdjustment()}>{this.props.t('StockAdjustmentImport.Stock_Adjusment')}<PlusOutlined /></Button>
                                        </Col>
                                    </Row>
                                </>
                            }
                            </Card>
                        </div>
                    </Content>
                </div>
            </Spin>
        );
    }
}
export default withTranslation()(StockAdjustmentImport)
