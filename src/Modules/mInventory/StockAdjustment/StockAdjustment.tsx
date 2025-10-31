import 'antd/dist/antd.css';
import { Layout, Row, Col, Table, Button, Card, Pagination } from 'antd';
import React from 'react';
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { StockAdjustmentService } from './StockAdjustmentService.service';
import { GetStockAdjustmentStoreCreation } from './StockAdjustmentStore.store';
import { withTranslation } from 'react-i18next';
const { Content } = Layout;

interface ICycleCountReport {
    SelecteRowsValues: any,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    TenantID: number,
    TenantCode: string,
    CCM_TRN_CycleCount_ID: number,
    PageSize: number,
    PageIndex: number,
    selectedRowKeys: any,
    StockListData: any
}

@observer
class StockAdjustment extends React.Component<any, ICycleCountReport> {
    columns: any = [];
    data: any = [];
    StockAdjustmentEntityObject: any = [];
    IntiateStockEntityObject: any = [];
    UserInfo: UserInfoEntity;
    StockAdjustmentServiceobj: StockAdjustmentService;
    constructor(props: any) {
        super(props);
        this.StockAdjustmentServiceobj = new StockAdjustmentService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            SelecteRowsValues: [],
            selectedRowKeys: [],
            StockListData: [],
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            TenantID: 0,
            TenantCode: '',
            CCM_TRN_CycleCount_ID: 0,
            PageSize: 25,
            PageIndex: 1
        }
        this.columns = [
            { title: `${this.props.t('StockAdjustment.S_No')}`, render: (text: any, record: any, index: any) => `${index + 1}` },
            { title: `${this.props.t('StockAdjustment.Location')}`, dataIndex: 'Location' },
            { title: `${this.props.t('StockAdjustment.Pallet_Carton')}`, dataIndex: 'pallet' },
            { title: `${this.props.t('StockAdjustment.SKU')}`, dataIndex: 'MCode' },
            { title: `${this.props.t('StockAdjustment.SKU_Description')}`, dataIndex: 'MDescription' },
            { title: `${this.props.t('StockAdjustment.SLOC')}`, dataIndex: 'SLoc' },//MDescription
            { title: `${this.props.t('StockAdjustment.Mfg_Date')}`, dataIndex: 'MfgDate' },//CartonCode
            { title: `${this.props.t('StockAdjustment.Exp_Date')}`, dataIndex: 'ExpDate' },
            { title: `${this.props.t('StockAdjustment.MRP')}`, dataIndex: 'MRP', align: 'right' },
            { title: `${this.props.t('StockAdjustment.Proj_Ref_No')}`, dataIndex: 'ProjectRefNo' },
            { title: `${this.props.t('StockAdjustment.Batch_No')}`, dataIndex: 'BatchNo' },
            { title: `${this.props.t('StockAdjustment.Grade')}`, dataIndex: 'Grade' },
            { title: `${this.props.t('StockAdjustment.Serial_No')}`, dataIndex: 'SerialNo' },
            { title: `${this.props.t('StockAdjustment.Logical_Qty')}`, dataIndex: 'LogicalQuantity', align: 'right' },
            { title: `${this.props.t('StockAdjustment.Physical_Qty')}`, dataIndex: 'PhysicalQuantity', align: 'right' },
            {
                title: `${this.props.t('StockAdjustment.Activity_Timestamp')}`, dataIndex: 'ActivityTimestamp',
                render: (text: any, record: any, index: any) => {
                    return (
                        <span>  {(text === null || text === "" || text === " ") ? '' : text}</span>
                    )
                }
            },
            { title: `${this.props.t('StockAdjustment.User_Name')}`, dataIndex: 'UserName' },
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
    InitiateStock = async () => {
        if (!this.state.selectedRowKeys.length) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('StockAdjustment_StickyMsg.Please_select_at_least_one_record'));
            return false;
        }
        var obj1: any = []
        for (let i = 0; i < this.state.selectedRowKeys.length; i++) {
            var index = this.state.StockListData.findIndex((item: any) => item.UniqueID === this.state.selectedRowKeys[i]);
            if (index > -1) {
                obj1.push({
                    "CCM_TRN_CycleCount_ID": this.state.StockListData[index].CCM_TRN_CycleCount_ID,
                    "CartonCode": this.state.StockListData[index].pallet,
                    "Location": this.state.StockListData[index].Location,
                    "LogicalQuantity": this.state.StockListData[index].LogicalQuantity,
                    "MCode": this.state.StockListData[index].MCode,
                    "PhysicalQuantity": this.state.StockListData[index].PhysicalQuantity,
                    "RID": this.state.StockListData[index].RID,
                    "BatchNo": this.state.StockListData[index].BatchNo,
                    "MRP": this.state.StockListData[index].MRP,
                    "ProjectRefNo": this.state.StockListData[index].ProjectRefNo,
                    "SerialNo": this.state.StockListData[index].SerialNo,
                    "MfgDate": this.state.StockListData[index].MfgDate,
                    "ExpDate": this.state.StockListData[index].ExpDate,
                    "SLoc": this.state.StockListData[index].SLoc,
                    "TenantCode": this.state.StockListData[index].TenantCode,
                    "TenantID": this.state.StockListData[index].TenantID,
                    "Grade": this.state.StockListData[index].Grade || ""
                })
            }
        }
        this.IntiateStockEntityObject = {
            CCM_TRN_CycleCount_ID: this.state.CCM_TRN_CycleCount_ID,
            UserID: this.UserInfo.UserID,
            TenantCode: this.state.TenantCode,
            TenantID: this.state.TenantID,
            DataJson: obj1
        }
        const res: any = await this.StockAdjustmentServiceobj.IntiateStockService(this.IntiateStockEntityObject);
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData.Table[0].N);
            if (ID === 1) {
                this.stickyText(true, 'success', 'Success', this.props.t('StockAdjustment_StickyMsg.StockAdjusment_Successfully_Completed'));
                setTimeout(() => {
                    this.componentDidMount();
                }, 3000)
                return false;
            }
            if (ID === 5) {
                this.stickyText(true, 'error', 'Error', this.props.t('StockAdjustment_StickyMsg.Not_Created_Please_contact_Inventrax'));
                this.componentDidMount();
                return false;
            }
            if (ID === 6) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('StockAdjustment_StickyMsg.Not_Created'));
                this.componentDidMount();
                return false;
            }
            if (ID === 7) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('StockAdjustment_StickyMsg.only_1_Quantity_can_be_Enter_for_Serial_No'));
                this.componentDidMount();
                return false;
            }
            if (ID === 4) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('StockAdjustment_StickyMsg.Stock_is_not_avaiable_in_Bin_Location'));
                this.componentDidMount();
                return false;
            }
            if (ID === 3) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('StockAdjustment_StickyMsg.Tenant_Data_not_available'));
                this.componentDidMount();
                return false;
            }
            if (getData?.Table[0]?.S) {
                this.stickyText(true, 'error', 'Error', getData.Table[0].S);
                this.componentDidMount();
            }
            else {
                this.stickyText(true, 'error', 'Error', this.props.t('StockAdjustment_StickyMsg.Error'));
                this.componentDidMount();
            }
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
        }
    }

    onSelectChange = (selectedRowKeys: React.Key[]) => {
        this.setState({ sticky_show: false, selectedRowKeys });
    };

    onChangePagination = async (page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        this.StockAdjustmentEntityObject = {
            "CCM_TRN_CycleCount_ID": Number(this.props.match.params.ID),//this.props.match.params.id, Number(this.props.match.params.id),
            "AccountID": this.UserInfo.AccountID,
            "Rownumber": page,
            "NofRecordsPerPage": PageSize,
            "LocationID": 0,
            "MaterialMasterID": 0,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID,
            "IsExcel": 0
        }
        const GetData: any = await GetStockAdjustmentStoreCreation.GetStockAdjustmentStore(this.StockAdjustmentEntityObject)
        if (GetData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('StockAdjustment.No_data_found'));
        }
        if (GetData.length) {
            this.setState({
                TenantID: GetData[0].TenantID,
                TenantCode: GetData[0].TenantCode,
                CCM_TRN_CycleCount_ID: GetData[0].CCM_TRN_CycleCount_ID,
                StockListData: GetData,
                selectedRowKeys: []
            })
        }
    };
    async componentDidMount() {
        document.title = "FalconWMS - Cycle Count Report";
        if (!isNaN(this.props.match.params.ID)) {
            this.StockAdjustmentEntityObject = {
                "CCM_TRN_CycleCount_ID": Number(this.props.match.params.ID),//this.props.match.params.id, Number(this.props.match.params.id),
                "AccountID": this.UserInfo.AccountID,
                "Rownumber": this.state.PageIndex,
                "NofRecordsPerPage": this.state.PageSize,
                "LocationID": 0,
                "MaterialMasterID": 0,
                "LoginAccountId": this.UserInfo.AccountID,
                "LoginUserId": this.UserInfo.UserID,
                "LoginTanentId": this.UserInfo.TenantID,
                "IsExcel": 0
            }
            const GetData: any = await GetStockAdjustmentStoreCreation.GetStockAdjustmentStore(this.StockAdjustmentEntityObject)
            if (GetData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', "No data found");
            }
            if (GetData.length) {
                this.setState({
                    TenantID: GetData[0].TenantID,
                    TenantCode: GetData[0].TenantCode,
                    CCM_TRN_CycleCount_ID: GetData[0].CCM_TRN_CycleCount_ID,
                    StockListData: GetData,
                    selectedRowKeys: []
                })
            }
        }
    }
    public render() {
        const { selectedRowKeys } = this.state;
        const rowSelection = { selectedRowKeys, onChange: this.onSelectChange };
        const { GetStockAdjustmentList, TotalCount } = GetStockAdjustmentStoreCreation;
        var CycleCountName, AccountCycleCountName, CycleCountCode, SeqNo, CycleTimeInDays, StatusName = '';
        if (GetStockAdjustmentList.length) {
            CycleCountName = GetStockAdjustmentList[0].CycleCountName;
            AccountCycleCountName = GetStockAdjustmentList[0].AccountCycleCountName;
            CycleCountCode = GetStockAdjustmentList[0].CycleCountCode;
            SeqNo = GetStockAdjustmentList[0].SeqNo;
            CycleTimeInDays = GetStockAdjustmentList[0].CycleTimeInDays;
            StatusName = GetStockAdjustmentList[0].StatusName;
        }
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
                            <>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8}>
                                        <p><b>{this.props.t('StockAdjustment.Cycle_Count_Type')} : </b>{CycleCountName}</p>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <p><b>{this.props.t('StockAdjustment.Cycle_Count_Name')} : </b>{AccountCycleCountName}</p>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <p><b>{this.props.t('StockAdjustment.Cycle_Count_Seq_Code')} : </b>{CycleCountCode}</p>
                                    </Col>
                                </Row>
                            </>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={8}>
                                    <p><b>{this.props.t('StockAdjustment.Seq_No')} : </b>{SeqNo}</p>
                                </Col>
                                <Col className="gutter-row" span={8}>
                                    <p><b>{this.props.t('StockAdjustment.Frequency')} : </b>{CycleTimeInDays}</p>
                                </Col>
                                <Col className="gutter-row" span={8}>
                                    <p><b>{this.props.t('StockAdjustment.Status')} : </b>{StatusName}</p>
                                </Col>
                            </Row>
                            {GetStockAdjustmentList.length <= 0 ? <></> :
                                <>
                                    <Row gutter={16}>
                                        <Col span={24} className='Table_Scroll'>
                                            <Table
                                                rowKey="UniqueID"
                                                className="table-striped-rows"
                                                rowSelection={{ type: 'checkbox', ...rowSelection }}
                                                columns={this.columns}
                                                dataSource={GetStockAdjustmentList}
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
                                    <Row>
                                        {
                                            StatusName === "Completed" ? <></> : <Button onClick={() => this.InitiateStock()}>{this.props.t('StockAdjustment.Stock_Adjustment')}</Button>
                                        }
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

export default withTranslation()(StockAdjustment);