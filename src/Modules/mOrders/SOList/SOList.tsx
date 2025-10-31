import React from "react";
import { Layout, Row, Col, Button, Tooltip, Table, Spin, Card } from "antd";
import {
  FileExcelOutlined,
  SearchOutlined,
  PlusOutlined,
  EditOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import { Link, NavLink } from "react-router-dom";
import { observer } from "mobx-react";
import {
  IDetailsProps,
  IKeyValueData,
  ISOList,
  TenantDataEntityObject,
} from "./SOListUtils";
import { Service } from "../../../common/axiosSetup";
import { SOListService } from "./SOListService.service";
import { SOListStoreCreation } from "./SOListStore.store";
import XLSX from "xlsx-color";
import Autocomplete from "../../../common/AutoComplete/MerlinAutoComplete";
import { LoginStoreCreation } from "../../General/Login/LoginStore.store";
import { UserInfoEntity } from "../../General/Login/LoginUtils";
import { Excel, pageSizeOptions } from "../../../Auth/Api/Env";
import StickyText from "../../../common/StickyText/StickyText";
import { withTranslation } from "react-i18next";
import moment from "moment";
import { CommonAutoCompleteServices } from "../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service";
const { Content } = Layout;

@observer
class SOList extends React.Component<any, IDetailsProps, ISOList> {
  columns: any = [];
  data: any = [];
  Service: Service;
  SOListServiceObj: SOListService;
  SOList_Columns: any = [];
  UserInfo: UserInfoEntity;
  CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
  constructor(props: any) {
    super(props);
    this.Service = new Service();
    this.SOListServiceObj = new SOListService();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.handleChange = this.handleChange.bind(this);
    this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
    this.state = {
      TenantDropDown: [],
      OutwardStatusDropDown: [],
      OutwardNumberDropDown: [],
      selectedKey: 0,
      TenantID: 0,
      TenantName: '',
      SOStatusID: 0,
      StatusName: "",
      SOHeaderID: 0,
      SONumber: "",
      selectText: "",
      spin_loading: false,
      sticky_show: false,
      sticky_type: "",
      sticky_title: "",
      sticky_message: "",
      FromDate: "",
      ToDate: "",
      OrderType: '',
      OrderTypeID: 0,
      OrderTypeDropDown:[]
    };

    this.SOList_Columns = [
      {
        key: "1",
        title: `${this.props.t("SOList.Outward_No")}`,
        dataIndex: "SONumber",
        render: (text: any, record: any) => (
          <div>
            {/* {record.channelid === 1} */}
            {/* <div><img src={record.channelid === 1 ? Amazonlogo : record.channelid === 3 ? FKlogo : Amazonlogo} alt='logo' style={{ height: '35px', width: '35px' }} /></div> */}
            <div>{text}</div>
          </div>
        ),
      },
      {
        key: "3",
        title: `${this.props.t("SOList.Tenant_Code")}`,
        dataIndex: "TenantCode",
      },
      {
        key: "4",
        title: `${this.props.t("SOList.Customer_Code")}`,
        dataIndex: "CustomerCode",
      },
      {
        key: "5",
        title: `${this.props.t("SOList.Order_Date")}`,
        dataIndex: "sodate",
      },
      {
        key: "6",
        title: `${this.props.t("SOList.Outward_Type")}`,
        dataIndex: "SOType",
      },
      {
        key: "7",
        title: `${this.props.t("SOList.OBD_Numbers")}`,
        dataIndex: "OBDNumbers",
        render: (text: any) => {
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
        }
      },
      {
        key: "9",
        title: `${this.props.t("SOList.Status")}`,
        dataIndex: "StatusName",
        width: 100,
        hidden: false,
      },
      {
        title: `${this.props.t("SOList.Edit")}`,
        dataIndex: "",
        key: "x",
        render: (text: any, record: any, index: any) => (
          <>
            {record.StatusName === "Canceled" ? (
              <></>
            ) : (
              <Link
                target="_blank"
                to={`${`./SalesOrderInfo`}/${record.SOHeaderID}/${
                  record.TenantID
                }`}
              >
                <span>
                  <Tooltip placement="left" title={this.props.t("SOList.Edit")}>
                    <EditOutlined />
                  </Tooltip>
                </span>
              </Link>
            )}
          </>
        ),
      },
    ]
    // .filter((item) => !item.hidden);
  }
  ClearDropdownData = () => {
    this.setState({
      sticky_show: false,
      TenantDropDown: [],
      OutwardStatusDropDown: [],
      OutwardNumberDropDown: [],
    });
  };
  ConfirmPicking = (record: any) => {};
  PrintLable = (record: any) => {};
  export = async () => {
    var SOListEntityObject = {
      soNumber: this.state.SONumber,
      soStatusID: this.state.SOStatusID,
      tenant: "",
      accountID_New: this.UserInfo.AccountID,
      userTypeID_New: this.UserInfo.UserTypeID,
      tenantID_New: this.state.TenantID,
      userID_New: this.UserInfo.UserID,
      fromdate:this.state.FromDate,
      todate: this.state.ToDate,
      SOTypeID: this.state.OrderTypeID
    };
    const res: any = await SOListStoreCreation.SOListExcelStore(
      SOListEntityObject
    );
    if (res.length) {
      const workSheet = XLSX.utils.json_to_sheet(res);
      const workBook = XLSX.utils.book_new();
      var len = Object.keys(res[0]).length + 65;
      for (let i = 65; i < len; i++) {
        workSheet[`${String.fromCharCode(i)}1`].s = {
          fill: {
            patternType: "solid",
            fgColor: { rgb: Excel.ExcelHeaderBGColor },
          },
          font: { bold: true },
        };
      }
      workSheet["!cols"] = [
        { width: 22},
        { width: 12 },
        { width: 14 },
        { width: 15 },
        { width: 20 },
        { width: 40 },
      ];
      XLSX.utils.book_append_sheet(workBook, workSheet, "columns");
      //Buffer
      // let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
      //Binary string
      XLSX.write(workBook, { bookType: "xlsx", type: "binary" });
      //Download
      XLSX.writeFile(workBook, "SOListExcel.xlsx");
    } else {
      this.stickyText(
        true,
        "warning",
        "Warning",
        this.props.t("SOList_StickyMsg.NoData_Export")
      );
      this.componentDidMount();
    }
  };
  TenantDataAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ TenantID: 0, TenantName: "" });
    }
    this.ClearDropdownData();
    let TenantDataEntityObject: any = {
      prefix: prefix,
      accountID: this.UserInfo.AccountID,
      userid: this.UserInfo.UserID,
      tenantID: this.state.TenantID
    };
    const res: any = await this.CommonAutoCompleteServicesObj.getTenantDropdown_Account_User_Tenant_Service(TenantDataEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
      }
    }
    this.setState({ TenantDropDown: tempData, sticky_show: false });
  };
  onSelectTenantData = (data: IKeyValueData[]) => {
    this.setState({ TenantID: data[0].key, TenantName: data[0].value });
    this.ClearDropdownData();
  };
  OutwardStatusAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ SOStatusID: 0, StatusName: "" });
    }
    this.ClearDropdownData();
    let OutwardStatusEntityObject = {};
    const res: any =
      await this.CommonAutoCompleteServicesObj.getOutwardStatusService(
        OutwardStatusEntityObject
      );
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].SOStatusID,
          value: getData[i].StatusName,
        });
      }
    }
    this.setState({ OutwardStatusDropDown: tempData, SOStatusID: 0 });
  };
  onSelectOutwardStatus = (data: IKeyValueData[]) => {
    this.setState({ SOStatusID: data[0].key, StatusName: data[0].value });
    this.ClearDropdownData();
  };
  OutwardNumberDataAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ SOHeaderID: 0, SONumber: "" });
    }
    this.ClearDropdownData();
    let OutwardNumberDataEntityObject: any = {
      logTenantID: this.state.TenantID,
      logAccountID: this.UserInfo.AccountID,
      prefix: prefix,
      isToolItem: 0
    };
    const res: any =
      await this.CommonAutoCompleteServicesObj.getOutwardNumberDataService(
        OutwardNumberDataEntityObject
      );
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].SOHeaderID,
          value: getData[i].SONumber,
        });
      }
    }
    this.setState({ OutwardNumberDropDown: tempData });
  };
  onSelectOutwardNumberData = (data: IKeyValueData[]) => {
    this.setState({ SOHeaderID: data[0].key, SONumber: data[0].value });
    this.ClearDropdownData();
  };

  OrderTypeAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ OrderTypeID: 0, OrderType: "" });
    }
    this.ClearDropdownData();
    let SOOrderTypeEntityObject: any = {
      prefix: prefix,
    };
    const res: any =
      await this.CommonAutoCompleteServicesObj.getSO_OrderTypeDropdownService( SOOrderTypeEntityObject );
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].SOTypeID,
          value: getData[i].SoType,
        });
      }
    }
    this.setState({ OrderTypeDropDown: tempData });
  };
  onSelectOrderType = (data: IKeyValueData[]) => {
    this.setState({ OrderTypeID: data[0].key, OrderType: data[0].value });
    this.ClearDropdownData();
  };

  GetListBySearch = async () => {
    var SOListEntityObject = {
      soNumber: this.state.SONumber,
      soStatusID: this.state.SOStatusID,
      tenant: "",
      accountID_New: this.UserInfo.AccountID,
      userTypeID_New: this.UserInfo.UserTypeID,
      tenantID_New: this.state.TenantID,
      userID_New: this.UserInfo.UserID,
      fromdate:this.state.FromDate,
      todate: this.state.ToDate,
      SOTypeID: this.state.OrderTypeID
    };
    const res: any = await SOListStoreCreation.getSOListStore(
      SOListEntityObject
    );
    if (res === 0) {
      this.stickyText(
        true,
        "warning",
        "Warning",
        this.props.t("SOList_StickyMsg.NoData")
      );
      return false;
    }
  };
  public handleChange = (e: any) => {
    this.setState({ ...this.state, [e.target.name]: e.target.value });
  };
  componentDidMount = async () => {
    document.title = "FalconWMS - SO List";
    var SOListEntityObject = {
      soNumber: "",
      soStatusID: 0,
      tenant: "",
      accountID_New: this.UserInfo.AccountID,
      tenantID_New: this.state.TenantID,
      userTypeID_New: this.UserInfo.UserTypeID,
      userID_New: this.UserInfo.UserID,
      fromdate:"",
      todate: "",
      SOTypeID: this.state.OrderTypeID
    };
    const res: any = await SOListStoreCreation.getSOListStore(SOListEntityObject);
    if (res === 0) {
      this.stickyText(
        true,
        "warning",
        "Warning",
        this.props.t("SOList_StickyMsg.NoData")
      );
      return false;
    }
  };
  stickyText(show: boolean, type: string, title: string, message: string) {
    this.setState({
      sticky_show: show,
      sticky_type: type,
      sticky_title: title,
      sticky_message: message,
    });
    return false;
  }
  getDataFromSticky(val: boolean) {
    this.setState({ sticky_show: val });
  }
  render() {
    const { SOList } = SOListStoreCreation;
    return (
      <Spin spinning={this.state.spin_loading}>
        <div>
          <>
            {this.state.sticky_show ? (
              <StickyText
                display={this.state.sticky_show}
                sticky_type={this.state.sticky_type}
                sticky_title={this.state.sticky_title}
                sticky_message={this.state.sticky_message}
                sendData={this.getDataFromSticky}
                key={this.state.sticky_title}
              />
            ) : (
              <></>
            )}
          </>
          <Content>
            <div className="site-layout-background layout_height">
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
                        label={this.props.t("SOList.Tenant")}
                      />
                      <SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.OutwardStatusDropDown}
                        onValueSelect={this.onSelectOutwardStatus}
                        defaultValue={this.state.StatusName}
                        AutocompleteOnChange={this.OutwardStatusAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.StatusName}
                        label={this.props.t("SOList.Outward_Status")}
                      />
                      <SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.OutwardNumberDropDown}
                        onValueSelect={this.onSelectOutwardNumberData}
                        defaultValue={this.state.SONumber}
                        AutocompleteOnChange={
                          this.OutwardNumberDataAutoComplete
                        }
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.SONumber}
                        label={this.props.t("SOList.Outward_Number")}
                      />
                      <SearchOutlined className="Icon_Align" />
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
                      />
                      <SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                </Row>
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input
                        type="date"
                        name="FromDate"
                        min={this.state.ToDate}
                        max={this.state.ToDate === "" ? new Date().toISOString().split('T')[0] : this.state.ToDate}
                        value={
                          this.state.FromDate !== "Invalid date" ||
                            this.state.FromDate !== null
                            ? moment(this.state.FromDate).format("YYYY-MM-DD")
                            : ""
                        }
                        onChange={this.handleChange}
                      />
                      <label>{this.props.t("PODetailsInfo.FromDate")}</label>
                      <CalendarOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input
                        type="date"
                        name="ToDate"
                        min={this.state.FromDate}
                        max={new Date().toISOString().split('T')[0]}
                        value={
                          this.state.ToDate !== "Invalid date" ||
                          this.state.ToDate !== null
                            ? moment(this.state.ToDate).format("YYYY-MM-DD")
                            : ""
                        }
                        onChange={this.handleChange}
                      />
                      <label>{this.props.t("PODetailsInfo.ToDate")}</label>
                      <CalendarOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  
                  <Col className="gutter-row" span={6}></Col>
                  <Col className="gutter-row  button-alignment" span={6}>
                    <Button onClick={() => this.GetListBySearch()}>
                      {this.props.t("SOList.Search")}
                      <SearchOutlined />
                    </Button>
                    {/* <NavLink
                      className="nav-link"
                      exact
                      to="/Orders/CreateSalesOrderInfo"
                    >
                      <Button style={{ padding: "5px 5px" }}>
                        {this.props.t("SOList.Add")}
                        <PlusOutlined />
                      </Button>
                    </NavLink> */}
                    <Button
                      onClick={() => this.export()}
                      style={{ padding: "5px 5px" }}
                    >
                      {this.props.t("SOList.Export")} <FileExcelOutlined />
                    </Button>
                  </Col>
                </Row>
                <Row>
                  <Col className="gutter-row button-alignment" span={24}>
                    <Table
                      rowKey="SOHeaderID"
                      className="table-striped-rows"
                      columns={this.SOList_Columns}
                      scroll={{ x: 1200 }}
                      dataSource={SOList}
                      pagination={{
                        pageSizeOptions: pageSizeOptions,
                        showSizeChanger: true,
                        defaultPageSize: 25,
                        hideOnSinglePage:
                          SOList !== undefined
                            ? SOList.length <= 25
                              ? true
                              : false
                            : true,
                      }}
                    />
                  </Col>
                </Row>
              </Card>
            </div>
          </Content>
        </div>
      </Spin>
    );
  }
}

export default withTranslation()(SOList);
