import { Layout, Row, Col, Button, Tooltip, Table, Spin, Card } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Link, NavLink } from 'react-router-dom';
import { observer } from 'mobx-react';
import React from 'react';
import { Service } from '../../../common/axiosSetup';
import { EmployeeReturnListStoreCreation } from './EmployeeReturnListStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import {
  IPOList,
  IKeyValueData,
  IDetailsProps,
  POListEntityObject
} from './EmployeeReturnListUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { PODetailsStoreCreation } from '../PODetailsInfo/PODetailsStore.store';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
const { Content } = Layout;

@observer
class EmployeeReturnList extends React.Component<any, IDetailsProps, IPOList>{
  columns: any = [];
  data: any = [];
  CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
  Service: Service;
  POList_Columns: any = [];
  UserInfo: UserInfoEntity;
  constructor(props: any) {
    super(props);
    this.Service = new Service();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
    this.state = {
      TenantDropDown: [],
      InwardStatusDropDown: [],
      OrdersDropDown: [],
      selectedKey: 0,
      POStatusID: 0,
      StatusName: '',
      TenantID: 0,
      TenantName: '',
      POHeaderID: 0,
      PONumber: '',
      searchText: '',
      spin_loading: false,
      sticky_show: false,
      sticky_type: '',
      sticky_title: '',
      sticky_message: '',
      EmpDropdownData: [],
      EmployeeID: 0,
      EmployeeName: '',
      RequestHeaderID: 0, 
      RequestRefNo: '',
      QOHeaderID: 0, 
      QONumber: '' ,
      QO_DropDownData:[],
      EmpRequestStatusID: 0, 
      RequestStatus: '',
      StatusDropdownData:[]
    }

    this.POList_Columns = [
      { key: "1", title: `${this.props.t('EmployeeReturnList.S_No')}`, 
      dataIndex: "SNO",
      render: (text: any, record: any, index: any) => index + 1,
    },
      { key: "2", title: `${this.props.t('EmployeeReturnList.Order_No')}`, dataIndex: 'OrderNo' },
      { key: "3", title: `${this.props.t('EmployeeReturnList.Quality_Order_No')}`, dataIndex: 'QONumber' },
      { key: "4", title: `${this.props.t('EmployeeReturnList.Employee_Name')}`, dataIndex: 'EmployeeName' },
      { key: "5", title: `${this.props.t('EmployeeReturnList.Employee_Code')}`, dataIndex: 'EmployeeCode' },
      { key: "8", title: `${this.props.t('EmployeeReturnList.Status')}`, dataIndex: 'Status' },
      {
        title: `${this.props.t('POList.Edit')}`,
        dataIndex: '',
        key: 'x',
        render: (text: any, record: any, index: any) =>
          <span>
            {
              record.StatusName === 'Canceled' ? "" :
                <>
                  <Link target="_blank" to={`${`./EmployeeRequestForm`}/${record.RequestHeaderID}`}>
                    <span >
                      <Tooltip placement="left" title={this.props.t('EmployeeReturnList.Edit')}>
                        <EditOutlined />
                      </Tooltip>
                    </span>
                  </Link>
                  {/* &nbsp;&nbsp;
                  <span>
                    <Tooltip placement="right" title={this.props.t('EmployeeReturnList.Delete')}>
                      <DeleteOutlined />
                    </Tooltip>
                  </span> */}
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
      InwardStatusDropDown: [],
      OrdersDropDown: [],
    })
  }
  TenantDataAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ TenantID: 0, TenantName: '' });
    }
    this.ClearDropdownData();
    let TenantDataEntityObject: any = {
      prefix: prefix,
      accountID: this.UserInfo.AccountID,
      tenantID: this.UserInfo.TenantID
    }
    const res: any = await this.CommonAutoCompleteServicesObj.getTenantDropdown_Account_TenantService(TenantDataEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
      }
    }
    this.setState({ TenantDropDown: tempData, sticky_show: false });
  }
  onSelectTenantData = (data: IKeyValueData[]) => {
    this.setState({ TenantID: data[0].key, TenantName: data[0].value })
    this.ClearDropdownData();
  }
  EmployeeListComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ EmployeeID: 0, EmployeeName: '' });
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
      }
    }
    this.setState({ EmpDropdownData: tempData, sticky_show: false });
  }
  onSelectEmployeeList = (data: IKeyValueData[]) => {
    this.setState({ EmployeeID: data[0].key, EmployeeName: data[0].value })
  }
  OrdersDataAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ RequestHeaderID: 0, RequestRefNo: '' });
    }
    this.ClearDropdownData();
    let OrdersDataEntityObject: any = {
      prefix: prefix
    }
    const res: any = await this.CommonAutoCompleteServicesObj.GetOrderforIssueService(OrdersDataEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result);
      var tempData = [];
      if (getData.length === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.No_Data'));
        this.setState({ OrdersDropDown: [] });
        return false;
      }
      else {
        for (var i = 0; i < getData.length; i++) {
          tempData.push({ key: getData[i].RequestHeaderID, value: getData[i].RequestRefNo })
        }
        this.setState({ OrdersDropDown: tempData, sticky_show: false });
      }
    }
  }
  onSelectOrdersData = (data: IKeyValueData[]) => {
    this.setState({ RequestHeaderID: data[0].key, RequestRefNo: data[0].value })
    this.ClearDropdownData();
  }
  QO_AutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ QOHeaderID: 0, QONumber: '' });
    }
    this.ClearDropdownData();
    let QONumberEntityObject: any = {
      prefix: prefix
    }
    const res: any = await this.CommonAutoCompleteServicesObj.GetQONumberService(QONumberEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result);
      var tempData = [];
      if (getData.length === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.No_Data'));
        this.setState({ QO_DropDownData: [] });
        return false;
      }
      else {
        for (var i = 0; i < getData.length; i++) {
          tempData.push({ key: getData[i].RequestHeaderID, value: getData[i].QONumber })
        }
        this.setState({ QO_DropDownData: tempData, sticky_show: false });
      }
    }
  }
  onSelect_QO_Data = (data: IKeyValueData[]) => {
    this.setState({ QOHeaderID: data[0].key, QONumber: data[0].value })
    this.ClearDropdownData();
  }
  
  StatusAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ QOHeaderID: 0, QONumber: '' });
    }
    this.ClearDropdownData();
    let GetStatusForEmpEntityObject: any = {
      prefix: prefix
    }
    const res: any = await this.CommonAutoCompleteServicesObj.GetStatusForEmpService(GetStatusForEmpEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result);
      var tempData = [];
      if (getData.length === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.No_Data'));
        this.setState({ StatusDropdownData: [] });
        return false;
      }
      else {
        for (var i = 0; i < getData.length; i++) {
          tempData.push({ key: getData[i].EmpRequestStatusID, value: getData[i].RequestStatus })
        }
        this.setState({ StatusDropdownData: tempData, sticky_show: false });
      }
    }
  }
  onSelectStatusData = (data: IKeyValueData[]) => {
    this.setState({ EmpRequestStatusID: data[0].key, RequestStatus: data[0].value })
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
  GetListBySearch = async () => {
    if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.Please_Select_Tenant'));
      return false;
    }
    let POListEntityObject: POListEntityObject = {
      "employeeID": this.state.EmployeeID,
      "requestHeaderID": this.state.RequestHeaderID,
      "requestTypeID": 0,
      "saP_MDNumber": this.state.QOHeaderID,
      "empRequestStatusID": this.state.EmpRequestStatusID,
      "tenantId": this.state.TenantID,
      "rownumber": 1,
      "nofRecordsPerPage": 1000000
    };
    const res: any = await EmployeeReturnListStoreCreation.getPOListStore(POListEntityObject);
    if (res === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.No_Data'));
      return false;
    }
  }
  async componentDidMount() {
    document.title = "FalconWMS - Employee Return List";
    let POListEntityObject: any = {
      employeeID: this.state.EmployeeID,
      requestHeaderID: this.state.RequestHeaderID,
      requestTypeID: 0,
      saP_MDNumber: 0,
      empRequestStatusID: this.state.EmpRequestStatusID,
      tenantId: this.state.TenantID,
      rownumber: 1,
      nofRecordsPerPage: 1000000,
    };
    const res: any = await EmployeeReturnListStoreCreation.getPOListStore(POListEntityObject);
    if (res === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.No_Data'));
      return false;
    }
    PODetailsStoreCreation.ClearStore();
  }
  public render() {
    const { EmpList } = EmployeeReturnListStoreCreation;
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
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.TenantDropDown}
                        onValueSelect={this.onSelectTenantData}
                        defaultValue={this.state.TenantName}
                        AutocompleteOnChange={this.TenantDataAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.TenantName}
                        label={this.props.t('EmployeeReturnList.Site')}
                      /><SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.EmpDropdownData}
                        onValueSelect={this.onSelectEmployeeList}
                        defaultValue={this.state.EmployeeName}
                        AutocompleteOnChange={this.EmployeeListComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.EmployeeName}
                        label={this.props.t('EmployeeReturnList.Employee')}
                      /><SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.OrdersDropDown}
                        onValueSelect={this.onSelectOrdersData}
                        defaultValue={this.state.RequestRefNo}
                        AutocompleteOnChange={this.OrdersDataAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.RequestRefNo}
                        label={this.props.t('EmployeeReturnList.Order')}
                      /><SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.QO_DropDownData}
                        onValueSelect={this.onSelect_QO_Data}
                        defaultValue={this.state.QONumber}
                        AutocompleteOnChange={this.QO_AutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.QONumber}
                        label={this.props.t('EmployeeReturnList.Quality_Order_No')}
                      /><SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                </Row>
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.StatusDropdownData}
                        onValueSelect={this.onSelectStatusData}
                        defaultValue={this.state.RequestStatus}
                        AutocompleteOnChange={this.StatusAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.RequestStatus}
                        label={this.props.t('EmployeeReturnList.Status')}
                      /><SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row button-alignment" span={18}>
                    <Button onClick={() => this.GetListBySearch()}>{this.props.t('POList.Search')}<SearchOutlined /></Button>
                    <NavLink className="nav-link" exact to='/Orders/EmployeeRequestForm/0'>
                      <Button >{this.props.t('POList.Add')} <PlusOutlined /></Button>
                    </NavLink>
                  </Col>
                </Row>
                <Row >
                  <Col className="gutter-row button-alignment" span={24}>
                    <Table
                      rowKey="POHeaderID"
                      className="table-striped-rows"
                      columns={this.POList_Columns}
                      dataSource={EmpList}
                      pagination={{
                        pageSizeOptions: pageSizeOptions,
                        showSizeChanger: true,
                        defaultPageSize: 25,
                        hideOnSinglePage: EmpList !== undefined ? EmpList.length <= 25 ? true : false : true
                      }}
                    />
                  </Col>
                </Row>
              </Card>
            </div>
          </Content>
        </div>
      </Spin>
    )
  }
}

export default withTranslation()(EmployeeReturnList);