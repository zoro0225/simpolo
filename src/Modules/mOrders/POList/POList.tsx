import { Layout, Row, Col, Button, Tooltip, Table, Spin, Card } from 'antd';
import { SearchOutlined, EditOutlined, CalendarOutlined, FileExcelOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { observer } from 'mobx-react';
import React from 'react';
import { Excel } from './../../../Auth/Api/Env'
import { POListService } from './POListService.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import XLSX from 'xlsx-color';
import { POListStoreCreation } from './POListStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import StickyText from '../../../common/StickyText/StickyText';
import {
  IPOList,
  IKeyValueData,
  IDetailsProps
} from './POListUtils';
import { pageSizeOptions } from './../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { PODetailsStoreCreation } from '../PODetailsInfo/PODetailsStore.store';
import moment from 'moment';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
const { Content } = Layout;

@observer
class POList extends React.Component<any, IDetailsProps, IPOList>{
  columns: any = [];
  data: any = [];
  CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
  POListServiceObj: POListService;
  POList_Columns: any = [];
  UserInfo: UserInfoEntity;
  constructor(props: any) {
    super(props);
    this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
    this.POListServiceObj = new POListService();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.handleChange = this.handleChange.bind(this);
    this.state = {
      TenantDropDown: [],
      InwardStatusDropDown: [],
      InwardNumberDropDown: [],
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
      FromDate: "",
      ToDate: "",
      OrderTypeID: 0,
      OrderType: "",
      OrderTypeDropDown:[]
    }

    this.POList_Columns = [
      { key: "1", title: `${this.props.t('POList.Order_Ref_No')}`, dataIndex: 'PONumber' },
      { key: "3", title: `${this.props.t('POList.Tenant_Code')}`, dataIndex: 'CompanyName' },
      { key: "4", title: `${this.props.t('POList.Supplier_Code')}`, dataIndex: 'SupplierCode' },
      { key: "5", title: `${this.props.t('POList.Order_Type')}`, dataIndex: 'POType' },
      { key: "6", title: `${this.props.t('POList.Order_Date')}`, dataIndex: 'PODate', render: (text: any) => <>{DateFormatStoreCreation.DateFormat(text)}</> },
      { key: "7", title: `${this.props.t('POList.In_Ship_Ref_No')}`, dataIndex: 'StoreRefNos', render: (text: any) => {
          const dataArray: any = text?.split(',');
          const groupedData: any = [];
          for (let i = 0; i < dataArray?.length; i += 5) {
            groupedData.push(dataArray?.slice(i, i + 5));
          };
          return (
            <>
              {
                groupedData?.map((group: any, groupIndex: any) => (
                  <div key={groupIndex}>
                    {group?.map((value: any, index: any) => (
                      <span key={index}>
                        {value}
                        {index < group?.length - 1 && ', '}
                      </span>
                    ))}
                    {groupIndex < groupedData?.length - 1 && ', '}
                  </div>
                ))
              }
            </>
          )
      }},//StoreRefNos
      { key: "8", title: `${this.props.t('POList.Status')}`, dataIndex: 'StatusName' },
      {
        title: `${this.props.t('POList.Edit')}`,
        dataIndex: '',
        key: 'x',
        render: (text: any, record: any, index: any) =>
          <span>
            {
              record.StatusName === 'Canceled' ? "" :
                <Link target="_blank" to={`${`./PODetailsInfo`}/${record.POHeaderID}/${record.TenantID}`}>
                  <span ><Tooltip placement="left" title={this.props.t('POList.Edit')}>
                    <EditOutlined />
                  </Tooltip>
                  </span>
                </Link>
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
      InwardNumberDropDown: [],
    })
  }

  export = async () => {
    let POListEntityObject: any = {
      poNumber: this.state.PONumber,
      poStatusID: this.state.POStatusID,
      tenantID: this.state.TenantID,
      accountID: this.UserInfo.AccountID,
      userTypeID: this.UserInfo.UserTypeID,
      userID: this.UserInfo.UserID,
      SearchText: this.state.searchText,
      tenant: "",
      Todate: this.state.ToDate,
      fromdate: this.state.FromDate,
      POTypeID: this.state.OrderTypeID
    };
    const res: any = await POListStoreCreation.POListExportStore(POListEntityObject);

    if (res.length) {
      const workSheet = XLSX.utils.json_to_sheet(res);
      const workBook = XLSX.utils.book_new()
      var len = Object.keys(res[0]).length + 65;
      for (let i = 65; i < len; i++) {
        workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
      }
      workSheet['!cols'] = [{ width: 19 }, { width: 12 }, { width: 14 }, { width: 15 }, { width: 23 }, { width: 14 },  { width: 20 }];


      XLSX.utils.book_append_sheet(workBook, workSheet, "PO List")
      XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
      XLSX.writeFile(workBook, "POListExcel.xlsx")
    }
    else {
      this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.No_Data'));
      this.componentDidMount();
    }
  }
  TenantDataAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ TenantID: 0, TenantName: '' });
    }
    this.ClearDropdownData();
    let TenantDataEntityObject: any = {
      prefix: prefix,
      accountID: this.UserInfo.AccountID,
      userid: this.UserInfo.UserID,
      tenantID: this.state.TenantID
    }
    const res: any = await this.CommonAutoCompleteServicesObj.getTenantDropdown_Account_User_Tenant_Service(TenantDataEntityObject);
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
  InwardStatusAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ POStatusID: 0, StatusName: '' });
    }
    this.ClearDropdownData();
    let InwardStatusEntityObject = {}
    const res: any = await this.CommonAutoCompleteServicesObj.GetInwardStatusService(InwardStatusEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result);
      var tempData = [];
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].POStatusID, value: getData[i].StatusName })
      }
      this.setState({ InwardStatusDropDown: tempData, sticky_show: false });
    }
  }
  onSelectInwardStatus = (data: IKeyValueData[]) => {
    this.setState({ POStatusID: data[0].key, StatusName: data[0].value })
    this.ClearDropdownData();
  }
  InwardNumberDataAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ POHeaderID: 0, PONumber: '' });
    }
    this.ClearDropdownData();
    if (this.state.TenantID === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.Please_Select_Tenant'));
      return false;
    }
    let InwardNumberDataEntityObject: any = {
      prefix: prefix,
      accountID: this.UserInfo.AccountID,
      tenantID: this.state.TenantID,
      logTenantID: this.state.TenantID
    }
    //const res: any = await this.CommonAutoCompleteServicesObj.GetInwardStatusService(InwardNumberDataEntityObject);
    const res: any = await this.CommonAutoCompleteServicesObj.getInwardNumberDataService(InwardNumberDataEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result);
      var tempData = [];
      if (getData.length === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.No_Data'));
        this.setState({ InwardNumberDropDown: [] });
        return false;
      }
      else {
        for (var i = 0; i < getData.Table.length; i++) {
          tempData.push({ key: getData.Table[i].POHeaderID, value: getData.Table[i].PONumber })
        }
        this.setState({ InwardNumberDropDown: tempData, sticky_show: false });
      }
    }
  }
  onSelectInwardNumberData = (data: IKeyValueData[]) => {
    this.setState({ POHeaderID: data[0].key, PONumber: data[0].value })
    this.ClearDropdownData();
  }
  OrderTypeAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ OrderTypeID: 0, OrderType: "" });
    }
    this.ClearDropdownData();
    let SOOrderTypeEntityObject: any = {
      prefix: prefix,
    };
    const res: any =
      await this.CommonAutoCompleteServicesObj.getPO_OrderTypeDropdownService(SOOrderTypeEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].POTypeID,
          value: getData[i].POType,
        });
      }
    }
    this.setState({ OrderTypeDropDown: tempData });
  };
  onSelectOrderType = (data: IKeyValueData[]) => {
    this.setState({ OrderTypeID: data[0].key, OrderType: data[0].value });
    this.ClearDropdownData();
  };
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
    let POListEntityObject: any = {
      PONumber: this.state.PONumber,
      POStatusID: this.state.POStatusID,
      TenantID: this.state.TenantID,
      AccountID: this.UserInfo.AccountID,
      UserTypeID: this.UserInfo.UserTypeID,
      UserID: this.UserInfo.UserID,
      // SearchText: this.state.searchText,
      Tenant: this.state.TenantName,
      fromdate: this.state.FromDate,
      Todate: this.state.ToDate,
      POTypeID: this.state.OrderTypeID
    };
    const res: any = await POListStoreCreation.getPOListStore(POListEntityObject);
    if (res === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.No_Data'));
      return false;
    }
  }
  public handleChange = (e: any) => {
    this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
  }
  async componentDidMount() {
    document.title = "FalconWMS - PO List";
    let POListEntityObject: any = {
      PONumber: this.state.PONumber,
      POStatusID: this.state.POStatusID,
      TenantID: this.state.TenantID,
      Tenant: "",
      AccountID_New: this.UserInfo.AccountID,
      UserTypeID_New: this.UserInfo.UserTypeID,
      TenantID_New: this.state.TenantID,
      UserID_New: this.UserInfo.UserID,
      SearchText: this.state.searchText,
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.state.TenantID,
      POTypeID: this.state.OrderTypeID
    };
    const res: any = await POListStoreCreation.getPOListStore(POListEntityObject);
    if (res === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('POList_StickyMsg.No_Data'));
      return false;
    }
    PODetailsStoreCreation.ClearStore();
  }
  public render() {
    const { POList } = POListStoreCreation;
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
                        label={this.props.t('POList.Tenant')}
                      /><SearchOutlined className="Icon_Align" />
                      {/* <span className="required-label"></span> */}
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.InwardStatusDropDown}
                        onValueSelect={this.onSelectInwardStatus}
                        defaultValue={this.state.StatusName}
                        AutocompleteOnChange={this.InwardStatusAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.StatusName}
                        label={this.props.t('POList.Inward_Status')}
                      /><SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.InwardNumberDropDown}
                        onValueSelect={this.onSelectInwardNumberData}
                        defaultValue={this.state.PONumber}
                        AutocompleteOnChange={this.InwardNumberDataAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.PONumber}
                        label={this.props.t('POList.Inward_Number')}
                      /><SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.OrderTypeDropDown}
                        onValueSelect={this.onSelectOrderType}
                        defaultValue={this.state.OrderType}
                        AutocompleteOnChange={this.OrderTypeAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.OrderType}
                        label="Order Type"
                      /><SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                </Row>
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="date"
                        name="FromDate"
                        min={this.state.ToDate}
                        max={new Date()?.toISOString()?.split('T')[0]}
                        value={this.state.FromDate !== 'Invalid date' || this.state.FromDate !== null ? moment(this.state.FromDate).format("YYYY-MM-DD") : ''}
                        onChange={this.handleChange}
                      />
                      <label>{this.props.t('PODetailsInfo.FromDate')}</label>
                      <CalendarOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="date"
                        name="ToDate"
                        min={this.state.FromDate}
                        max={new Date()?.toISOString()?.split('T')[0]}
                        // disabled={this.state.FromDate === "" ? true : false}
                        value={this.state.ToDate !== 'Invalid date' || this.state.ToDate !== null ? moment(this.state.ToDate).format("YYYY-MM-DD") : ''}
                        onChange={this.handleChange}
                      />
                      <label>{this.props.t('PODetailsInfo.ToDate')}</label>
                      <CalendarOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}></Col>

                  <Col className="gutter-row button-alignment" span={6}>
                    <Button onClick={() => this.GetListBySearch()}>{this.props.t('POList.Search')}<SearchOutlined /></Button>
                    {/* <NavLink className="nav-link" exact to='/Orders/PODetailsInfo/0/0'>
                      <Button style={{ padding: '0px 7px' }}>{this.props.t('POList.Add')} <PlusOutlined /></Button>
                    </NavLink> */}
                    <Button onClick={() => this.export()} style={{ padding: '0px 7px' }} >{this.props.t('POList.Export')} <FileExcelOutlined /></Button>
                  </Col>
                </Row>
                <Row>
                  <Col span={24}>
                  </Col>
                </Row>
                <Row >
                  <Col className="gutter-row button-alignment" span={24}>
                    <Table
                      rowKey="POHeaderID"
                      className="table-striped-rows"
                      columns={this.POList_Columns}
                      dataSource={POList}
                      pagination={{
                        pageSizeOptions: pageSizeOptions,
                        showSizeChanger: true,
                        defaultPageSize: 25,
                        hideOnSinglePage: POList !== undefined ? POList.length <= 25 ? true : false : true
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

export default withTranslation()(POList);