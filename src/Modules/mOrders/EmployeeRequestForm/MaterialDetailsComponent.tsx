import { Layout, Row, Col, Button, Tooltip, Table, InputNumber } from 'antd';
import { observer } from 'mobx-react';
import React from 'react';
import { ReloadOutlined } from '@ant-design/icons';
import { Service } from '../../../common/axiosSetup';
import { EmployeeRequestFormService } from './EmployeeRequestFormService.service'
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { IDetailsProps, IPOList } from './EmployeeRequestFormUtils';
import { EmployeeRequestFormStoreCreation } from './EmployeeRequestFormStore.store';
const { Content } = Layout;

@observer
class MaterialDetailsComponent extends React.Component<any, IDetailsProps, IPOList>{
    columns: any = [];
    data: any = [];
    MaterialCompleteServiceobj: EmployeeRequestFormService;
    Service: Service;
    // MDetails_Columns: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.MaterialCompleteServiceobj = new EmployeeRequestFormService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TenantDropDown: [],
            EmpDropdownData: [],
            InwardNumberDropDown: [],
            InwardStatusDropDown: [],
            LocationDropDown: [],
            Materialdata: [],
            searchText: "",
            selectedKey: 0,
            POStatusID: 0,
            StatusName: '',
            TenantID: 0,
            TenantCode: '',
            POHeaderID: 0,
            SAP_MDNumber: '',
            spin_loading: false,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            Employee: "",
            EmployeeID: 0,
            LocationID: 0,
            Location: '',
            OrderNo: '',
            QOrderNo: "",
            SODate: "",
            QAD: "",
            Remarks: "",
            PickQuantity: 0,
            RequestedQty:0,
            HeaderData: [],
            MDetails_Columns: [],
            ReturnQty:0
        }
    }
    setColumns = () => {
        this.setState({
            MDetails_Columns: [
                { key: "1", title: `${this.props.t('EmployeeRequestForm.Line_No')}`, dataIndex: 'RowNumber' },
                { key: "2", title: `${this.props.t('EmployeeRequestForm.SKU')}`, dataIndex: 'Part' },
                { key: "3", title: `${this.props.t('EmployeeRequestForm.UoM')}`, dataIndex: 'UoM' },
                { key: "4", title: `${this.props.t('EmployeeRequestForm.Received_Qty')}`, dataIndex: 'Quantity' },
                { key: "5", title: `${this.props.t('EmployeeRequestForm.BatchNo')}`, dataIndex: 'BatchNo' },
                { key: "6", title: `${this.props.t('EmployeeRequestForm.Project_Ref')}`, dataIndex: 'ProjectRefNo' },
                {
                    key: "7", title: `${this.props.t('EmployeeRequestForm.Requested_Qty')}`, dataIndex: 'RequestedQty',
                    render: (text: any, record: any) => <>
                        <input type='text' min="0" className='table_input_text' 
                            name='RequestedQty'
                            value={text === null || text === undefined || text === '' ? '' : text}
                            disabled={this.state.HeaderData[0].EmpRequestStatusID === 2 || this.state.HeaderData[0].EmpRequestStatusID ===4 ? true : false}
                            onChange={(e) => { this.handleChangeRequestedQty(e, record) }} />
                    </>
                },
                {
                    key: "8", title: `${this.props.t('EmployeeRequestForm.Picked_Qty')}`,
                    dataIndex: 'PickQuantity',
                    render: (text: any, record: any) =>
                        <input type='text' min="0" className='table_input_text'
                            name='PickQuantity'
                            value={text === null || text === undefined || text === '' ? '' : text}
                            disabled={this.state.HeaderData[0].EmpRequestStatusID === 1 || this.state.HeaderData[0].EmpRequestStatusID === 4 ? true : false}
                            onChange={(e) => { this.handleChangeQty(e, record) }} />
                },
                { key: "9", title: `${this.props.t('EmployeeRequestForm.Result')}`, dataIndex: 'QADResult' },
                {
                    title: `${this.props.t('EmployeeRequestForm.Action')}`,
                    dataIndex: '',
                    key: 'x',
                    render: (text: any, record: any, index: any) =>
                        <span ><Tooltip placement="left" title={this.props.t('EmployeeRequestForm.Action')}>
                            <ReloadOutlined onClick={() => this.MaterialQtyUpdate(record)} />
                        </Tooltip>
                        </span>
                }
            ]
        })
    }

    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            TenantDropDown: [],
            InwardStatusDropDown: [],
            InwardNumberDropDown: [],
        })
    }
    handleChangeRequestedQty(e: any, record: any) {
        var input = e.target.value.replace(/  +/g, ' ');
        var LabSampleDataTemp = this.state.Materialdata
        var index = LabSampleDataTemp.findIndex((item: any) => item.RowNumber === record.RowNumber);
        // if (e.target.value === "" || re.test(e.target.value)) {
        //     if (Number(RequestedQty) > record.Quantity) {
        //         e.preventDefault()
        //         this.stickyText(true, 'warning', 'Warning', 'Plesse enter lessthan Received Quantity')
        //         LabSampleDataTemp[index].RequestedQty = '';
        //         this.setState({ Materialdata: LabSampleDataTemp });
        //     }
        //     else {
        //         LabSampleDataTemp[index].RequestedQty = RequestedQty;
        //         this.setState({ Materialdata: LabSampleDataTemp, sticky_show: false });
        //     }
        // }
        // else {
        //     LabSampleDataTemp[index].RequestedQty = RequestedQty;
        //     this.setState({ Materialdata: LabSampleDataTemp, sticky_show: false });
        // }
        // this.forceUpdate();
        const re = /^\d{0,5}(\.\d{0,2})?$/;  // /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
        if (e.target.value === "0") {
            LabSampleDataTemp[index].RequestedQty = "0";
            this.setState({ ...this.state, RequestedQty: 0, Materialdata: LabSampleDataTemp, sticky_show: false });
        }
        else if (e.target.value === "" || re.test(e.target.value)) {
            if (LabSampleDataTemp[index].Quantity < Number(e.target.value)) {
                this.stickyText(true, 'warning', 'warning', "Quantity exceeded");
                return false
            }
            else {
                LabSampleDataTemp[index].RequestedQty = e.target.value
                this.setState({ ...this.state, Materialdata: LabSampleDataTemp, sticky_show: false });
            }
        }
        this.setColumns();
    }
    handleChangeQty(e: any, record: any) {
        var input = e.target.value.replace(/  +/g, ' ');
        var tempData = Object.assign([], this.state.Materialdata)
        let index = tempData.findIndex((data: any) => data.RowNumber === record.RowNumber)
        const re = /^\d{0,5}(\.\d{0,2})?$/;
        if (e.target.value === "0") {
            tempData[index].PickQuantity = "0";
            this.setState({ ...this.state, PickQuantity: 0, Materialdata: tempData, sticky_show: false });
        }
        else if (e.target.value === "" || re.test(e.target.value)) {
            if (tempData[index].Quantity < Number(e.target.value)) {
                this.stickyText(true, 'warning', 'warning', "Quantity exceeded");
                return false
            }
            else {
                tempData[index].PickQuantity = e.target.value
                this.setState({ ...this.state, Materialdata: tempData, sticky_show: false });
            }
        }
        this.setColumns()
    }
    MaterialQtyUpdate = async (record: any) => {
        if (this.state.HeaderData[0].RequestStatus !== "Released") {
            let MaterialQtyUpdateEntityObject: any = {
                "requestedQuantity": record.RequestedQty,
                "headerID": Number(this.props.Location.match.params.id),
                "lineNumber": record.LineNumber,
                "materialMasterID": record.MaterialMasterID,
                "batchNo": record.BatchNo,
                "fromStorageLocationID": record.StorageLocationID,
                "requestDetailsID": record.RequestDetailsID,
                "userID": this.UserInfo.UserID,
                "projectRefNo": record.ProjectRefNo,
                "EmpRequestStatusID": this.state.HeaderData.EmpRequestStatusID,
                "receivedQuantity": record.Quantity
            }
            const res: any = await this.MaterialCompleteServiceobj.MaterialQtyUpdate(MaterialQtyUpdateEntityObject);
            if (res.status === 200) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('EmployeeRequestForm.Material_Qty_saved_successfully')}`);
                this.componentDidMount();
                this.setState({ PickQuantity: 0 })
                return false;
            }
        }
        else {
            let MaterialQtyInitiateEntityObject: any = {
                "requestDetailsID": record.RequestDetailsID,
                "receivedQuantity": record.Quantity,
                "pickedQuantity": record.PickQuantity,
                "userID": this.UserInfo.UserID,
                "headerID": Number(this.props.Location.match.params.id)
            }
            const res: any = await this.MaterialCompleteServiceobj.MaterialQtyPickUpdate(MaterialQtyInitiateEntityObject);

            if (res.status === 200) {
                var getData = JSON.parse(res.data.result).Table
                if (getData[0].N === 1) {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('EmployeeRequestForm.Material_Qty_saved_successfully')}`);
                    this.componentDidMount();
                    this.setState({ PickQuantity: 0 })
                    return false;
                }
                else if (getData[0].N === 2) {
                    this.stickyText(true, 'warning', 'Warning', 'Stock not available at location');
                    this.componentDidMount();
                    this.setState({ PickQuantity: 0 })
                    return false;
                }
                else {
                    this.stickyText(true, 'error', 'Error', 'Error while processing..!');
                }
            }
        }
    }

    InitiatePick = async () => {
        let InitiatePickEntityObject: any = {
            "tenantID": this.state.HeaderData[0].TenantID,
            "requestHeaderID": Number(this.props.Location.match.params.id),
            "userID": this.UserInfo.UserID,
            "roles": this.UserInfo.Roles
        }
        const res: any = await this.MaterialCompleteServiceobj.InitiatePickService(InitiatePickEntityObject);
        if (res.status === 200) {
            var getData = Number(JSON.parse(res.data?.result)?.Table[0]?.N)
            if (getData === 1) {
                this.stickyText(true, 'success', 'Success', 'Picking process has intiated successfully');
                this.componentDidMount();
                this.setState({ PickQuantity: 0 })
            }
            else if (getData === -2) {
                this.stickyText(true, 'warning', 'Warning', 'No line items for selected po');
                return false;
            }
            else if (getData === -99 || Number(JSON.parse(res.data.result)) === -99) {
                this.stickyText(true, 'warning', 'Warning', 'Only wareHouse manager can be accessed');
                return false;
            }
            else if (getData === -1) {
                this.stickyText(true, 'error', 'Error', 'Error from QAD');
                return false;
            }
            else {
                this.stickyText(true, 'error', 'Error', 'Error while processing..!');
                return false;
            }
        }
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
    async componentDidMount() {
        document.title = "FalconWMS - Employee Return List";
        let headerEntityObject: any = {
            requestHeaderID: Number(this.props.Location.match.params.id),
            rownumber: 1,
            nofRecordsPerPage: 1000000
        };
        const tempData: any = await EmployeeRequestFormStoreCreation.GetEmployeeRequestStore(headerEntityObject);
        this.setState({ Materialdata: tempData.Table2, HeaderData: tempData.Table })
        this.setColumns();
    }
    public render() {
        // const { Materialdata } = this.state;
        return (
            <div>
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
                {
                    this.state.HeaderData[0]?.EmpRequestStatusID === 2 ? <></> :
                        <Row gutter={16}>
                            <Col className="gutter-row" span={18}></Col>
                            <Col className="gutter-row button-alignment" span={6} >
                                <Button onClick={this.InitiatePick}>{this.props.t('EmployeeRequestForm.Initiate_Pick')}</Button>
                            </Col>
                        </Row>
                }
                <Row gutter={16}>
                    <Col className="gutter-row" span={24}>
                        <Table
                            rowKey="LineNumber"
                            className="table-striped-rows"
                            columns={this.state.MDetails_Columns}
                            dataSource={this.state.Materialdata}
                            pagination={{
                                pageSizeOptions: pageSizeOptions,
                                showSizeChanger: true,
                                defaultPageSize: 25,
                                hideOnSinglePage: this.state.Materialdata !== undefined ? this.state.Materialdata.length <= 25 ? true : false : true
                            }}
                        />
                    </Col>
                </Row>
            </div>
        )
    }
}

export default withTranslation()(MaterialDetailsComponent);