import { Layout, Row, Col, Button, Tooltip } from 'antd';
import { Link } from 'react-router-dom';
import { observer } from 'mobx-react';
import React from 'react';
import { EditOutlined, DeleteOutlined, SearchOutlined, SaveOutlined } from '@ant-design/icons';
import { Service } from '../../../common/axiosSetup';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { EmployeeRequestFormService } from './EmployeeRequestFormService.service'
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { IKeyValueData, UserInfoEntity } from '../../General/Login/LoginUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { withTranslation } from 'react-i18next';
import { IDetailsProps, IPOList } from './EmployeeRequestFormUtils';
import { EmployeeRequestFormStoreCreation } from './EmployeeRequestFormStore.store';

@observer
class HeaderComponent extends React.Component<any, IDetailsProps, IPOList>{
    columns: any = [];
    data: any = [];
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    EmployeeHeaderSerivesObj: EmployeeRequestFormService;
    Service: Service;
    POList_Columns: any = [];
    SaveHeaderDataEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.EmployeeHeaderSerivesObj = new EmployeeRequestFormService();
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
            SODate: "",
            QAD: "",
            Remarks: "",
            Materialdata: [],
            ReturnQty: 0,
            HeaderData: [],
            MDetails_Columns: [],
            RequestedQty: 0,
            PickQuantity:0
        }

        this.POList_Columns = [
            { key: "1", title: `${this.props.t('EmployeeReturnList.S_No')}`, dataIndex: 'PONumber' },
            { key: "2", title: `${this.props.t('EmployeeReturnList.Order_No')}`, dataIndex: '' },
            { key: "3", title: `${this.props.t('EmployeeReturnList.Quality_Order_No')}`, dataIndex: 'CompanyName' },
            { key: "4", title: `${this.props.t('EmployeeReturnList.Employee_Name')}`, dataIndex: 'SupplierCode' },
            { key: "5", title: `${this.props.t('EmployeeReturnList.Employee_Code')}`, dataIndex: 'POType' },
            { key: "8", title: `${this.props.t('EmployeeReturnList.Status')}`, dataIndex: 'StatusName' },
            {
                title: `${this.props.t('POList.Edit')}`,
                dataIndex: '',
                key: 'x',
                render: (text: any, record: any, index: any) =>
                    <span>
                        {
                            record.StatusName === 'Canceled' ? "" :
                                <>
                                    <Link target="_blank" to={`${`./EmployeeRequestForm`}/${record.POHeaderID}`}>
                                        <span >
                                            <Tooltip placement="left" title={this.props.t('EmployeeReturnList.Edit')}>
                                                <EditOutlined />
                                            </Tooltip>
                                        </span>
                                    </Link>
                                    &nbsp;&nbsp;
                                    <span>
                                        <Tooltip placement="right" title={this.props.t('EmployeeReturnList.Delete')}>
                                            <DeleteOutlined />
                                        </Tooltip>
                                    </span>
                                </>
                        }
                    </span>

            },
        ]
    }

    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            TenantDropDown: [],
            EmpDropdownData: [],
            InwardNumberDropDown: [],
            LocationDropDown: []
        })
    }
    TenantDataAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantCode: '' });
        }
        this.ClearDropdownData();
        let TenantDataEntityObject: any = {
            prefix: prefix,
            accountID: this.UserInfo.AccountID,
            tenantID: this.UserInfo.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getTenantDropdown_Account_TenantService(TenantDataEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
            this.setState({ TenantDropDown: tempData });
        }
        // console.log(this.state.TenantDropDown)
        this.forceUpdate()
    }
    onSelectTenantData = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
        this.ClearDropdownData();
    }
    EmployeeListComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ EmployeeID: 0, Employee: '' });
        }
        let EmployeeListDropdownEntityObject: any = {
            prefix: prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getEmployeeListDropdownService(EmployeeListDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('KitPlannerList_StickyMsg.No_Data_found')}`);
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].EmployeeID, value: getData[i].Employee })
                }
                this.setState({ EmpDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectEmployeeList = (data: IKeyValueData[]) => {
        this.setState({ EmployeeID: data[0].key, Employee: data[0].value })
    }
    PONumberDataAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ POHeaderID: 0, SAP_MDNumber: '' });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select site');
            return false;
        }
        let InwardNumberDataEntityObject: any = {
            prefix: prefix,
            TenantID: this.state.TenantID.toString(),
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetPONumbersLabSampleRequestDropdownService(InwardNumberDataEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.No_Data'));
                this.setState({ InwardNumberDropDown: [] });
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].POHeaderID, value: getData[i].PONumber })
                }
                this.setState({ InwardNumberDropDown: tempData, sticky_show: false });
            }
        }
    }
    onSelectPONumberData = (data: IKeyValueData[]) => {
        this.setState({ POHeaderID: data[0].key, SAP_MDNumber: data[0].value })
        this.ClearDropdownData();
    }
    LocationDataAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ LocationID: 0, Location: '' });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select site');
            return false;
        }
        let InwardNumberDataEntityObject: any = {
            prefix: prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetLabSampleLocationDropdownService(InwardNumberDataEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.No_Data'));
                this.setState({ LocationDropDown: [] });
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].LocationID, value: getData[i].Location })
                }
                this.setState({ LocationDropDown: tempData, sticky_show: false });
            }
        }
    }
    onSelectLocationData = (data: IKeyValueData[]) => {
        this.setState({ LocationID: data[0].key, Location: data[0].value })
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
    SaveHeaderInfo = async () => {
        if (Number(this.state.TenantID) === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select site');
            return false;
        }
        if (this.state.EmployeeID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select employee');
            return false;
        }
        if (this.state.POHeaderID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select po number');
            return false;
        }
        if (this.state.LocationID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select sampling location');
            return false;
        }

        this.SaveHeaderDataEntityObject = {
            "requestHeaderID": 0,
            "requestTypeID": 2,
            "sapIssuePosting_MDNo": "",
            "supplierID": this.state.EmployeeID,
            "dockLocationID": this.state.LocationID,
            "empRequestStatusID": 1,
            "accountID": this.UserInfo.AccountID,
            "tenantID": this.state.TenantID,
            "createdBy": this.UserInfo.UserID,
            "poNumber": this.state.SAP_MDNumber
        }
        //return false;
        const res: any = await this.EmployeeHeaderSerivesObj.UpdateEmployeeHeaderDataService(this.SaveHeaderDataEntityObject);

        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var ID = getData[0].N;
            if (ID > 0) {
                this.stickyText(true, "success", "Success", 'Employee request created successfully');
                setTimeout(() => {
                    this.props.Location.history.push(`${`/Orders/EmployeeRequestForm`}/${ID}`)
                    this.componentDidMount();
                }, 3000);
                // return false;
            }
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
            this.setState({...this.state, ...getData[0]})
        }
    }
    public render() {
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
                            <input type="text" required
                                name="SAP_MDNumber"
                                value={this.state.OrderNo}
                                disabled
                            />
                            <label>{this.props.t('EmployeeRequestForm.Order_No')} </label>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex" >
                            <Autocomplete
                                options={this.state.TenantDropDown}
                                onValueSelect={this.onSelectTenantData}
                                defaultValue={this.state.TenantCode}
                                AutocompleteOnChange={this.TenantDataAutoComplete}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.TenantCode}
                                label={this.props.t('PODetailsInfo.Tenant')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.EmpDropdownData}
                                onValueSelect={this.onSelectEmployeeList}
                                defaultValue={this.state.Employee}
                                AutocompleteOnChange={this.EmployeeListComplete}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.Employee}
                                label={this.props.t('EmployeeReturnList.Employee')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.InwardNumberDropDown}
                                onValueSelect={this.onSelectPONumberData}
                                defaultValue={this.state.SAP_MDNumber}
                                AutocompleteOnChange={this.PONumberDataAutoComplete}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.SAP_MDNumber}
                                label={this.props.t('EmployeeRequestForm.PO_Number')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.LocationDropDown}
                                onValueSelect={this.onSelectLocationData}
                                defaultValue={this.state.Location}
                                AutocompleteOnChange={this.LocationDataAutoComplete}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.Location}
                                label={this.props.t('EmployeeRequestForm.Sampling_Location')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row button-alignment" span={18} >
                        {
                            (this.props.Location.match.params.id === "0") ?
                                <Button onClick={() => this.SaveHeaderInfo()}>{this.props.t('EmployeeRequestForm.Save')} <SaveOutlined /></Button>
                                :
                                ""
                        }
                    </Col>
                </Row>
            </div>
        )
    }
}

export default withTranslation()(HeaderComponent);