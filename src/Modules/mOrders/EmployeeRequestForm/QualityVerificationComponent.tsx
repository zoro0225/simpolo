import { Layout, Row, Col, Button, Tooltip, Select } from 'antd';
import { Link } from 'react-router-dom';
import { observer } from 'mobx-react';
import React from 'react';
import { EditOutlined, DeleteOutlined, SaveOutlined, CalendarOutlined } from '@ant-design/icons';
import { Service } from '../../../common/axiosSetup';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { IKeyValueData, UserInfoEntity } from '../../General/Login/LoginUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { withTranslation } from 'react-i18next';
import { IDetailsProps, IPOList } from './EmployeeRequestFormUtils';
import { EmployeeRequestFormStoreCreation } from './EmployeeRequestFormStore.store';
import moment from 'moment';
import { EmployeeRequestFormService } from './EmployeeRequestFormService.service';
const { Option } = Select;
@observer
class QualityVerificationComponent extends React.Component<any, IDetailsProps, IPOList>{
    columns: any = [];
    data: any = [];
    MaterialCompleteServiceobj: EmployeeRequestFormService;
    Service: Service;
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
            SODate: new Date(),
            QAD: "",
            Remarks: "",
            Materialdata: [],
            ReturnQty: 0,
            HeaderData: [],
            MDetails_Columns: [],
            RequestedQty: 0,
            PickQuantity:0
        }
    }

    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            TenantDropDown: [],
            InwardStatusDropDown: [],
            InwardNumberDropDown: [],
        })
    }
    InwardStatusAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ POStatusID: 0, StatusName: '' });
        }
        this.ClearDropdownData();
        // let InwardStatusEntityObject = {
        // }
        // const res: any = await this.OrderAutoCompleteServiceobj.getInwardStatusService(InwardStatusEntityObject);
        // // 
        // var getData = JSON.parse(res.data.entityObject.result);
        // var tempData = [];
        // if (res.status === 200) {
        //     for (var i = 0; i < getData.length; i++) {
        //         tempData.push({ key: getData[i].POStatusID, value: getData[i].StatusName })
        //     }
        // }
        // this.setState({ InwardStatusDropDown: tempData, sticky_show: false });
    }
    onSelectInwardStatus = (data: IKeyValueData[]) => {
        // 
        this.setState({ POStatusID: data[0].key, StatusName: data[0].value })
        this.ClearDropdownData();
    }
    InwardNumberDataAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ POHeaderID: 0, SAP_MDNumber: '' });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        // let InwardNumberDataEntityObject: any = {
        //     prefix: prefix,
        //     AccountID: this.UserInfo.AccountID,
        //     TenantID: this.state.TenantID,
        //     StatusID: this.state.POStatusID
        // }
        // const res: any = await this.OrderAutoCompleteServiceobj.getInwardNumberDataService(InwardNumberDataEntityObject);
        // var getData = JSON.parse(res.data.entityObject.result);
        // var tempData = [];
        // if (res.status === 200) {
        //     if (getData.length === 0) {
        //         this.stickyText(true, 'error', 'Error', this.props.t('POList_StickyMsg.No_Data'));
        //         this.setState({ InwardNumberDropDown: [] });
        //         return false;
        //     }
        //     else {
        //         for (var i = 0; i < getData.length; i++) {
        //             tempData.push({ key: getData[i].POHeaderID, value: getData[i].SAP_MDNumber })
        //         }
        //         this.setState({ InwardNumberDropDown: tempData, sticky_show: false });
        //     }
        // }
    }
    onSelectInwardNumberData = (data: IKeyValueData[]) => {
        this.setState({ POHeaderID: data[0].key, SAP_MDNumber: data[0].value })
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
    onSelectQAD = (value: any) => {
        this.setState({ QAD: value, sticky_show: false })
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    Clear = () => {
        this.setState({ SODate: '', QOrderNo: '', QAD:'' })
    }
    confirmQty = async () => {
        if (this.state.QOrderNo === '' || this.state.QOrderNo === null || this.state.QOrderNo === undefined) {
            this.stickyText(true, 'warning', 'Warning', 'Please enter quality order number');
            return false;
        }
        if (this.state.QAD === '' || this.state.QAD === null || this.state.QAD === undefined ) {
            this.stickyText(true, 'warning', 'Warning', 'Please select QAD account');
            return false;
        }
        let confirmQtyEntityObject: any = {
            "requestHeaderID": Number(this.props.Location.match.params.id),
            "qoNumber": this.state.QOrderNo,
            "qadAccount": this.state.QAD,
            "remarks": this.state.Remarks
        };

        const res: any = await this.MaterialCompleteServiceobj.EmployeeRequestConfirmation(confirmQtyEntityObject);
        var getData = JSON.parse(res?.data?.result);
        if (getData) {
            if (getData === 1) {
                this.stickyText(true, 'success', 'Success', 'Successfully confirmed quality verification details');
                setTimeout(() => {
                    this.componentDidMount()
                }, 3000);
            }
            else if (getData === 2) {
                this.stickyText(true, 'success', 'Success', 'The request has been processing..!');
                return false;
            }
            else if (getData === -1) {
                this.stickyText(true, 'error', 'Error', 'Error from QAD...!');
                return false;
            }
            else if (getData === -3) {
                this.stickyText(true, 'error', 'Error', 'Connection error ');
                return false;
            }
        }
        else {
            var getResponseCode = JSON.parse(res?.data?.responseCode);
            if (getResponseCode) {
                if (getResponseCode === -4) {
                    this.stickyText(true, 'warning', 'Warning', 'No data found');
                    return false;
                }
            }
            else {
                this.stickyText(true, 'error', 'Error', 'Error while processing');
                return false;
            }
        }
    }
    Get = async () => {
        let confirmQtyEntityObject: any = {
            "requestHeaderID": Number(this.props.Location.match.params.id)
        };
        const res: any = await this.MaterialCompleteServiceobj.UpsertQualityVerification(confirmQtyEntityObject);
        var getData = JSON.parse(res.data?.result);
        if (getData === 1) {
            this.stickyText(true, 'success', 'Success', "Shipment verified successfully");
            setTimeout(() => {
                this.componentDidMount()
            }, 3000);
        }
        else {
            this.stickyText(true, 'error', 'Error', 'Error while processing');
            return false;
        }
    }

    async componentDidMount() {
        document.title = "FalconWMS - Employee Return List";
        let headerEntityObject: any = {
            requestHeaderID: Number(this.props.Location.match.params.id),
            rownumber: 1,
            nofRecordsPerPage: 1000000
        };
        const tempData: any = await EmployeeRequestFormStoreCreation.GetEmployeeRequestStore(headerEntityObject);
        var getData = tempData?.Table
        if (getData) {
            this.setState({
                ...this.state, ...getData[0], QOrderNo: getData[0]?.QONumber, QAD: getData[0]?.QADAccount
            })
        }
    }
    public render() {
        const EmployeeData = this.state;
        const { Materialdata } = EmployeeRequestFormStoreCreation;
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
                <Row gutter={16}>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="date"
                                name="SODate"
                                min={new Date().toISOString().split('T')[0]}
                                onChange={this.handleChange}
                                value={moment(EmployeeData.SODate).format("YYYY-MM-DD")}
                            />
                            <label>{this.props.t('EmployeeRequestForm.Date')}</label>
                            <CalendarOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="text" required
                                name="QOrderNo"
                                value={EmployeeData.QOrderNo}
                                onChange={this.handleChange}
                            />
                            <label>{this.props.t('EmployeeRequestForm.Quality_Order_No')}</label>
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Select
                                showSearch
                                value={this.state.QAD}
                                style={{ fontSize: 11 }}
                                placeholder="Select QAD Account--"
                                optionFilterProp="children"
                                onChange={(value, event) => this.onSelectQAD(value)}
                            >
                                <Option value="">Select QAD Account--</Option>
                                <Option value="5121.003">5121.003</Option>
                                <Option value="5121.008">5121.008</Option>
                                <Option value="5121.002">5121.002</Option>
                                <Option value="45121.001">5121.001</Option>
                            </Select>
                            <label style={{ top: '-25px' }}>QAD Account</label>
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row button-alignment" span={6} >
                        <Button onClick={() => this.Clear()}>{this.props.t('EmployeeRequestForm.Clear')}</Button>
                        <Button onClick={() => this.confirmQty()}>{this.props.t('EmployeeRequestForm.Confirm')}</Button>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="text" required
                                name="Remarks"
                                value={EmployeeData.Remarks}
                                onChange={this.handleChange}
                            />
                            <label>{this.props.t('EmployeeRequestForm.Remarks')}</label>
                        </div>
                    </Col>
                    <Col className="gutter-row button-alignment" span={18} >
                        <Button disabled={Materialdata[0]?.EmpRequestStatusID === 4 ? false : true} className={Materialdata[0]?.EmpRequestStatusID === 4 ? "" : "disabledButtonInEmp" } onClick={() => this.Get()}>{this.props.t('EmployeeRequestForm.Verify')} <SaveOutlined /></Button>
                    </Col>
                </Row>
            </div>
        )
    }
}

export default withTranslation()(QualityVerificationComponent);