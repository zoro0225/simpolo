import "antd/dist/antd.css";
import { Layout, Row, Col, Button, Table, Tooltip, Modal } from "antd";
import { SettingOutlined, PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, ArrowRightOutlined, ClearOutlined, CloseOutlined, SaveOutlined } from "@ant-design/icons";
import { observer } from "mobx-react";
import React, { MouseEventHandler } from "react";
import { ItemMasterRequestService } from "./ItemMasterRequestService.service";
import { DropdownService } from "../../../common/Services/MasterDataAutoComplete/DropdownService.service";
import { MaterialMasterService } from "../MaterialMasterList/MaterialMasterService.service";
import { ItemMasterRequestStoreCreation } from "./ItemMasterRequestStore.store";
import Autocomplete from "../../../common/AutoComplete/MerlinAutoComplete";
import StickyText from "../../../common/StickyText/StickyText";
import { LoginStoreCreation } from "../../General/Login/LoginStore.store";
import { UserInfoEntity } from "../../General/Login/LoginUtils";
import DeleteConfirmationComponent from "../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent";
import { pageSizeOptions } from "../../../Auth/Api/Env";
import { withTranslation } from 'react-i18next';
const { Content } = Layout;

function onChange(pagination: any, filters: any, sorter: any, extra: any) {
  //console.log("params", pagination, filters, sorter, extra);
}
interface IKeyValueData {
  key: number;
  value: string;
}
interface IState {
  MeasurementTypeDropdownData: IKeyValueData[];
  FromDropdownData: IKeyValueData[];
  ToDropdownData: IKeyValueData[];
  UoMTypeDropdownData: IKeyValueData[];
  UoMDropdownData: IKeyValueData[];
  selectedKey: number;
  loading: boolean;
  visible: boolean;
  MaterialMasterID: number;
  MaterialMaster_UoMID: number;
  MeasurementTypeID: number;
  MeasurementTypeName: string;
  UoM: string;
  UoMID: number;
  UoMQty: number;
  UoMType: string;
  UoMTypeID: number;
  MMID: number;
  TenantID: number;
  CreatedBy: number;
  MultiPackage:number;
  sticky_show: boolean;
  sticky_type: string;
  sticky_title: string;
  sticky_message: string;
  show: boolean;
  //
  MeasurementID: number,
  Measurement: string,
  From_MeasurementID: number,
  From_Measurement: string,
  //
  TO_MeasurementID: number,
  TO_Measurement: string,
  //
  conversionresult: string,
  showdata: boolean,
  UOMConverstion: string,
  DeleteConfirmationShow: boolean,
  DeleteMessage: string,
  DeleteMessageTitle: string,
}
interface DeleteUoMConfigurationEntityObject {
  MaterialMaster_UoMID: number,
  LoginUserId: number,
  LoginAccountId: number,
  LoginTanentId: number,
}
@observer
 class UnitofMeasurementConfiguration extends React.Component<any, IState> {
  DropdownServiceobj: DropdownService;
  MaterialMasterListObj: MaterialMasterService;
  ItemMasterRequestServiceObj: ItemMasterRequestService;
  UoMConfigurationColumns: any = [];
  BasicMaterailListTemp: any = [];
  UserInfo: UserInfoEntity;

  handleOk: () => void;
  handleCancel: MouseEventHandler<HTMLElement> | undefined;
  constructor(props: any) {
    super(props);
    this.DropdownServiceobj = new DropdownService();
    this.MaterialMasterListObj = new MaterialMasterService();
    this.ItemMasterRequestServiceObj = new ItemMasterRequestService();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    const { BasicMaterailListTemp } = ItemMasterRequestStoreCreation;
    this.BasicMaterailListTemp = BasicMaterailListTemp[0];
    this.state = {
      MeasurementTypeDropdownData: [],
      FromDropdownData: [],
      ToDropdownData: [],
      UoMTypeDropdownData: [],
      UoMDropdownData: [],
      selectedKey: 0,
      loading: false,
      visible: false,
      MaterialMasterID: this.props.MMID,
      MaterialMaster_UoMID: 0,
      MeasurementTypeID: 0,
      MeasurementTypeName: "",
      UoM: "",
      UoMID: 0,
      UoMQty: 0,
      UoMType: "",
      UoMTypeID: 0,
      MMID: 0,
      TenantID: 0,
      CreatedBy: this.UserInfo.UserID,
      MultiPackage:0,
      sticky_show: false,
      sticky_type: "",
      sticky_title: "",
      sticky_message: "",
      show: false,
      //
      MeasurementID: 0,
      Measurement: "",
      From_MeasurementID: 0,
      From_Measurement: "",
      //
      TO_MeasurementID: 0,
      TO_Measurement: "",
      //
      conversionresult: "",
      showdata: false,
      UOMConverstion: "",
      DeleteConfirmationShow: false,
      DeleteMessage: "",
      DeleteMessageTitle: '',
    };

    this.UoMConfigurationColumns = [
      { title: `${this.props.t('EditItemMasterRequest.UoM_Type')}`, dataIndex: "UoMType" },
      { title: `${this.props.t('EditItemMasterRequest.UoM')}`, dataIndex: "UoM" },
      { title: `${this.props.t('EditItemMasterRequest.Qty_Per_UoM')}`, dataIndex: "UoMQty", align: "right" },
      // {
      //   title: `${this.props.t('EditItemMasterRequest.Edit')}`,
      //   dataIndex: "",
      //   key: "x",
      //   render: (text: any, record: any, index: any) => (
      //     <span onClick={() => this.showModal(record)}>
      //       <Tooltip placement="left" title={this.props.t('EditItemMasterRequest.Edit')}>
      //         <EditOutlined />
      //       </Tooltip>
      //     </span>
      //   ),
      // },
      // {
      //   title: `${this.props.t('EditItemMasterRequest.Delete')}`,
      //   dataIndex: "",
      //   textAlign: "center",
      //   render: (text: any, record: any, index: any) => (
      //     <span onClick={() => this.DeleteUoMConfigurationShow(record)}>
      //       <Tooltip placement="left" title={this.props.t('EditItemMasterRequest.Delete')}>
      //         <DeleteOutlined />
      //       </Tooltip>
      //     </span>
      //   ),
      // },
    ];

    this.handleOk = () => {
      setTimeout(() => {
        this.setState({ loading: false, visible: false });
      }, 3000);
    };
    this.handleCancel = () => {
      // 
      this.setState({
        visible: false,
      });
    };
  }
  ClearDropdownData = () => {
    this.setState({
      sticky_show: false,
      MeasurementTypeDropdownData: [],
      FromDropdownData: [],
      ToDropdownData: [],
      UoMTypeDropdownData: [],
      UoMDropdownData: [],
    })
  }
  showModal = (record: any) => {
    // 
    if (record.MaterialMaster_UoMID) {
      this.setState({
        ...record,
        visible: true,
        sticky_show: false,
      });
    } else {
      this.setState({
        MaterialMaster_UoMID: 0,
        MeasurementTypeID: 0,
        UoM: "",
        UoMID: 0,
        UoMQty: 0,
        UoMType: "",
        UoMTypeID: 0,
        visible: true,
        sticky_show: false,
      });
    }
  };
  clearpop = () => {
    this.setState({
      MaterialMaster_UoMID: 0,
      MeasurementTypeID: 0,
      UoM: "",
      UoMID: 0,
      UoMQty: 0,
      UoMType: "",
      UoMTypeID: 0,
      visible: true,
      sticky_show: false,
    });
  };
  MeasurementTypesAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        MeasurementTypeID: 0,
        MeasurementTypeName: "",
        sticky_show: false,
        From_Measurement: "",
        From_MeasurementID: 0,
        TO_MeasurementID: 0,
        TO_Measurement: "",
        UOMConverstion: ""
      });
    }
    this.ClearDropdownData();
    let MeasurementTypesEntityObject = {
      accountID: this.UserInfo.AccountID,
            tenantID: this.UserInfo.TenantID
    };
    const res: any =await this.ItemMasterRequestServiceObj.getMaterialParameterAutoCompleteService(MeasurementTypesEntityObject);
    var getData = JSON.parse(res.data.result);
    //  
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.Table3.length; i++) {
        tempData.push({
          key: getData.Table3[i].MeasurementTypeID,
          value: getData.Table3[i].MeasurementTypeName,
        });
      }
      this.setState({ MeasurementTypeDropdownData: tempData });
    }
  };
  onSelectIMeasurementTypes = (data: IKeyValueData[]) => {

    if (this.state.MeasurementTypeID !== data[0].key) {
      this.setState({
        From_Measurement: "",
        From_MeasurementID: 0,
        TO_Measurement: "",
        TO_MeasurementID: 0,
        UOMConverstion: ""
      });
    }
    this.setState({
      MeasurementTypeID: data[0].key,
      MeasurementTypeName: data[0].value,
    });
    this.ClearDropdownData();
  };
  UoMTypeAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ UoMTypeID: 0, UoMType: "", UOMConverstion: "", From_MeasurementID: 0, From_Measurement: "", TO_MeasurementID: 0, TO_Measurement: "" });
    }
    this.ClearDropdownData();
    let UoMTypesEntityObject = {
      accountID: this.UserInfo.AccountID,
            tenantID: this.UserInfo.TenantID
    };
    const res: any = await this.ItemMasterRequestServiceObj.getMaterialParameterAutoCompleteService(UoMTypesEntityObject);
    var getData = JSON.parse(res.data.result);
     ;
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.Table7.length; i++) {
        tempData.push({ key: getData.Table7[i].UoMTypeID, value: getData.Table7[i].UoMType });
      }
    }
    this.setState({ UoMTypeDropdownData: tempData });
  };
  onSelectUoMType = (data: IKeyValueData[]) => {
    if (data[0].key === 1 || data[0].key === 2) {
      this.setState({
        UoMTypeID: data[0].key,
        UoMType: data[0].value,
        UoMQty: 1,
        UOMConverstion: "",
      });
    } else {
      this.setState({
        UoMTypeID: data[0].key,
        UoMType: data[0].value,
        UoMQty: 0,
        UOMConverstion: "",
      });
    }
    this.ClearDropdownData();
  };
  FromAutoComplete = async (prefix: string) => {
     
    if (prefix === "") {
      this.setState({ From_MeasurementID: 0, TO_Measurement: "", TO_MeasurementID: 0, From_Measurement: "", UOMConverstion: "" })
    }
    this.ClearDropdownData();
    let GetFromMeasurementListEntityObject = {
      MeasurementID: this.state.MeasurementTypeID,
    }
    const res: any = await this.ItemMasterRequestServiceObj.GetFromMeasurementListService(GetFromMeasurementListEntityObject)
    var getData = JSON.parse(res.data.entityObject.result);
    var tempData = []
     
    if (res.status === 200) {
      for (var i = 0; i < getData.Table.length; i++) {
        tempData.push({ key: getData.Table[i].MeasurementID, value: getData.Table[i].Measurement })
      }
    }
    this.setState({ FromDropdownData: tempData });
  }
  onSelectFrom = (data: IKeyValueData[]) => {
    this.setState({ From_MeasurementID: data[0].key, From_Measurement: data[0].value });
    this.ClearDropdownData();
  };
  ToAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ TO_MeasurementID: 0, TO_Measurement: "", UOMConverstion: "" })
    }
    this.ClearDropdownData();
    let GetFromMeasurementListEntityObject = {
      MeasurementID: this.state.MeasurementTypeID,
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    }
    const res: any = await this.ItemMasterRequestServiceObj.GetFromMeasurementListService(GetFromMeasurementListEntityObject)
    var getData = JSON.parse(res.data.entityObject.result);
    var tempData = []
    if (res.status === 200) {
      for (var i = 0; i < getData.Table.length; i++) {
        tempData.push({ key: getData.Table[i].MeasurementID, value: getData.Table[i].Measurement })
      }
    }
    this.setState({ ToDropdownData: tempData });
  }
  onSelectTo = (data: IKeyValueData[]) => {
    this.setState({ TO_MeasurementID: data[0].key, TO_Measurement: data[0].value });
    this.ClearDropdownData();
  };
  UoMAutoComplete = async (prefix: string) => {
    const { BasicMaterailListTemp } = ItemMasterRequestStoreCreation;
    var BasicMaterailListTemp1 = BasicMaterailListTemp[0];
    if (prefix === "") {
      this.setState({UoMID: 0,UoM:''});
    }
    this.ClearDropdownData();
    let UoMTypesEntityObject = {
      accountID: this.UserInfo.AccountID,
      tenantID: this.UserInfo.TenantID
    };
    const res: any = await this.ItemMasterRequestServiceObj.getMaterialParameterAutoCompleteService(UoMTypesEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.Table8.length; i++) {
        if(BasicMaterailListTemp1.multipackage === true ) {
          if(getData.Table8[i].UoM === 'NO' || getData.Table8[i].UoM === 'EA'){
            tempData.push({ key: getData.Table8[i].UoMID, value: getData.Table8[i].UoM });
          }
        }
        else{
          tempData.push({ key: getData.Table8[i].UoMID, value: getData.Table8[i].UoM });
        }
      }
    }
    this.setState({ UoMDropdownData: tempData });
  };

  onSelectUoM = (data: IKeyValueData[]) => {
    this.setState({ UoMID: data[0].key, UoM: data[0].value });
    this.ClearDropdownData();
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
  getDataFromSticky(show: boolean) {
    this.setState({ sticky_show: show });
  }
  SaveUpdateUoMConfiguration = async () => {
     
    if (this.state.UoMTypeID === 0 || this.state.UoMTypeID === undefined || this.state.UoMTypeID === null) {
      this.stickyText(true, "warning", "Warning",this.props.t('EditItemMasterRequest_StickyMsg.Please_select_UoM_type'));
      return false;
    }
    
    if (this.state.UoMID === 0 || this.state.UoMID === undefined || this.state.UoMID === null) {
      this.stickyText(true, "warning", "Warning",this.props.t('EditItemMasterRequest_StickyMsg.Please_select_UoM'));
      return false;
    }
    var UoMQty:any=this.state.UoMQty.toString();
    if (UoMQty === "0" ||UoMQty === undefined ||UoMQty === null) {
      this.stickyText(true, "warning", "Warning", this.props.t('EditItemMasterRequest_StickyMsg.Please_enter_UoM_Quantity'));
      return false;
    }
     
    let SaveUpdateUoMConfigurationEntityObject = {
      materialMaster_UoMID: this.state.MaterialMaster_UoMID,
      tenantID: this.BasicMaterailListTemp.TenantID,
      materialMasterID: this.state.MaterialMasterID,
      uoMTypeID: this.state.UoMTypeID,
      uoMID: this.state.UoMID,
      uoMQty:UoMQty,
      createdBy: this.state.CreatedBy
    };
    const res: any = await this.ItemMasterRequestServiceObj.SaveUpdateUoMConfigurationService(SaveUpdateUoMConfigurationEntityObject);
     ;
    if (res.status === 200) {
      var getData = [];
      getData = JSON.parse(res.data.result);
      //console.log(getData);
      var ID = Number(getData);
      //alert(getData[0].N)
      if (ID === 1) {
        this.stickyText(true, "success", "Success", this.props.t('EditItemMasterRequest_StickyMsg.UoM_Saved_Successfully'));
        this.setState({ visible: false });
      }
      else if (ID === 2) {
        this.stickyText(true, "success", "Success", this.props.t('EditItemMasterRequest_StickyMsg.UoM_Updated_Successfully'));
        this.setState({ visible: false });
      }
      else if (ID === 3) {
        this.stickyText(true, "error", "Error", this.props.t('EditItemMasterRequest_StickyMsg.Cannot_Edit_as_UoM_is_configure_in_PO'));
      }
      else if (ID === 4) {
        this.stickyText(true, "error", "Error", this.props.t('EditItemMasterRequest_StickyMsg.UoM_already_exist'));
      }
      else if (ID === 5) {
        this.stickyText(true, "error", "Error", this.props.t('EditItemMasterRequest_StickyMsg.UoM_type_already_exist'));
      }
      else if (ID === 6) {
        this.stickyText(true, "error", "Error", this.props.t('EditItemMasterRequest_StickyMsg.First_Add_BUoM_and_MUoM'));
      }
      setTimeout(() => {
        this.reloadMethod();
      },2000)
    }
  }
  async DeleteUoMConfigurationShow(record: any) {
     
    this.setState({
      MaterialMaster_UoMID: record.MaterialMaster_UoMID,
      DeleteConfirmationShow: true,
      DeleteMessage: `${this.props.t('EditItemMasterRequest.Are_you_sure_you_want_to_delete_UoM_type')}`,
      sticky_show: false
    })
  }
  DeleteUoMConfiguration = async (deleteconfirmation: boolean) => {
    this.setState({ DeleteConfirmationShow: false, sticky_show: false })
    if (deleteconfirmation) {
      let DeleteUoMConfigurationEntityObject: DeleteUoMConfigurationEntityObject = {
        MaterialMaster_UoMID: this.state.MaterialMaster_UoMID,
        LoginAccountId: this.UserInfo.AccountID,
        LoginUserId: this.UserInfo.UserID,
        LoginTanentId: this.UserInfo.TenantID
      }
      const res: any =
        await this.ItemMasterRequestServiceObj.DeleteUoMConfigurationService(
          DeleteUoMConfigurationEntityObject
        );
       ;
      const data = JSON.parse(res.data.entityObject.result);
      this.setState({ visible: false });
      if (res.status === 200) {
        if (data[0].N === 1) {
          this.stickyText(true, "success", "Success", this.props.t('EditItemMasterRequest_StickyMsg.UoM_successfully_deleted'));
          this.reloadMethod();
        }
        else if (data[0].N === 2) {
          this.stickyText(true, "error", "Error", this.props.t('EditItemMasterRequest_StickyMsg.Cannot_delete_as_UoM_is_mapped_to_PO'));
        }
        else if (data[0].N === 3) {
          this.stickyText(true, "error", "Error", this.props.t('EditItemMasterRequest_StickyMsg.Cannot_delete_the_BUoM_until_MUoM_is_deleted'));
        }
      }
      setTimeout(() => {
        this.componentDidMount();
      },2000)
      
    }
  }
  UoMConverstion_hide() {
    if (this.state.MeasurementTypeID === 0 || this.state.MeasurementTypeID === null || this.state.MeasurementTypeID === undefined ) {
      this.stickyText(true, "error", "Error", this.props.t('EditItemMasterRequest_StickyMsg.Please_select_the_MeasureMent_Type'));
      return false;
    }
    else {
      this.setState({
        show: !this.state.show,
        sticky_show: false,
      });
    }
  }
  ConvertData = async () => {
    if (this.state.From_MeasurementID === 0 || this.state.From_MeasurementID === null || this.state.From_MeasurementID === undefined) {
      this.stickyText(true, 'error', "Error", this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_the_From_Measurement'));
      return false;
    }
    if (this.state.TO_MeasurementID === 0 || this.state.TO_MeasurementID === null || this.state.TO_MeasurementID === undefined) {
      this.stickyText(true, 'error', "Error", this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_the_To_Measurement'));
      return false;
    }
    else {
      this.setState({
        showdata: !this.state.show,
        sticky_show: false,
      });
    }
    let GetUOMConverstionEntityObject = {
      MeasurementTypeID: this.state.MeasurementTypeID,
      FromMeasurements: this.state.From_MeasurementID,
      ToMeasurements: this.state.TO_MeasurementID,
    }
    const UOMConverstion: any = await ItemMasterRequestStoreCreation.getConvertionStore(GetUOMConverstionEntityObject);
    this.setState({ UOMConverstion: UOMConverstion,sticky_show: false })
  }
  reloadMethod = async () => {
    this.setState({ sticky_show: false });
    let ItemMasterRequestEntityObject = {
      MaterialMasterID: this.props.MMID,
      AccountID_New: this.UserInfo.AccountID,
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    };
    await ItemMasterRequestStoreCreation.getPageLoadDataStore(ItemMasterRequestEntityObject);
  } 
  componentDidMount = async () => {
    this.setState({ sticky_show: false });
  };

  public handleChange = (e: any) => {
     
    if (e.target.name === 'UoMQty') {
      const re = /^\d{0,5}(\.\d{0,4})?$/;
      if (e.target.value === "" || re.test(e.target.value)) {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
      }
    }
    else {
      this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
  };
  public render() {
    const { visible } = this.state;
    const { UOMList } = ItemMasterRequestStoreCreation;
    const { t } = this.props;
    return (
      <div>
        <Content style={{ margin: "12px 12px" }}>
          <div>
            <>
              {
                this.state.DeleteConfirmationShow ?
                  <DeleteConfirmationComponent
                    display={this.state.DeleteConfirmationShow}
                    DeleteMessageTitle={this.state.DeleteMessageTitle}
                    DeleteMessage={this.state.DeleteMessage}
                    sendData={this.DeleteUoMConfiguration}
                  />
                  :
                  <></>
              }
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
            <Row gutter={16}>
              <Col className="gutter-row" span={6}>
                <div className="divFlex">
                  <Autocomplete
                    options={this.state.MeasurementTypeDropdownData}
                    defaultValue={this.state.MeasurementTypeName}
                    onValueSelect={this.onSelectIMeasurementTypes}
                    AutocompleteOnChange={this.MeasurementTypesAutoComplete}
                    aPICallRequired={true}
                    PrefixMinLenght={0}
                    key={this.state.MeasurementTypeName}
                    label={t('EditItemMasterRequest.Measurement_Type')}
                  />
                  <SearchOutlined className="Icon_Align" />
                </div>
              </Col>
              <Col className="gutter-row" span={6}></Col>
              <Col className="gutter-row" span={6}>
                <div className="btn__align">
                  {this.state.MeasurementTypeID !== 0 ? (
                    <Button onClick={() => this.UoMConverstion_hide()}>
                      {t('EditItemMasterRequest.UoM_Conversion')} <SettingOutlined />
                    </Button>
                  ) : ""}
                </div>
              </Col>
              <Col className="gutter-row IsButtonRequired" span={6}>
                <div className="btn__align">
                  <Button onClick={this.showModal}>
                  {t('EditItemMasterRequest.Add_UoM')} <PlusOutlined />
                  </Button>
                </div>
              </Col>
            </Row>
            {this.state.MeasurementTypeID === 0 || this.state.MeasurementTypeName === "" ? null :
              <>{this.state.show ? (
                <>
                  <Row gutter={16}>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <Autocomplete
                          options={this.state.FromDropdownData}
                          onValueSelect={this.onSelectFrom}
                          defaultValue={this.state.From_Measurement}
                          AutocompleteOnChange={this.FromAutoComplete}
                          aPICallRequired={true}
                          PrefixMinLenght={0}
                          key={this.state.From_Measurement}
                          label="From"
                        />
                        <SearchOutlined className="Icon_Align" />
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <Autocomplete
                          options={this.state.ToDropdownData}
                          onValueSelect={this.onSelectTo}
                          defaultValue={this.state.TO_Measurement}
                          AutocompleteOnChange={this.ToAutoComplete}
                          aPICallRequired={true}
                          PrefixMinLenght={0}
                          key={this.state.TO_Measurement}
                          label="To"
                        />
                        <SearchOutlined className="Icon_Align" />
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <Button onClick={() => this.ConvertData()}>Convert <ArrowRightOutlined /></Button>
                    </Col >
                    {this.state.showdata
                      ?
                      <Col className="gutter-row" ><h3> <b>{t('EditItemMasterRequest.UoM_Configuration')} : 0</b></h3></Col>
                      :
                      <Col className="gutter-row" ><h3> <b>{t('EditItemMasterRequest.UoM_Configuration')} </b>: {this.state.UOMConverstion}</h3></Col>}

                  </Row>
                </>
              ) : null}</>}

            <Row>
              <Col span={24}>
                <Table
                  columns={this.UoMConfigurationColumns}
                  dataSource={UOMList}
                  onChange={onChange}
                  pagination={{
                    pageSizeOptions: pageSizeOptions,
                    showSizeChanger: true,
                    defaultPageSize: 25,
                    hideOnSinglePage: UOMList !== undefined ? UOMList.length <= 25 ? true : false : true
                  }}
                />
              </Col>
            </Row>
          </div>
        </Content>

        <Modal
          visible={visible}
          title={t('EditItemMasterRequest.UoM_Conversion')}
          onOk={this.handleOk}
          onCancel={this.handleCancel}
          footer={[
            <Button key="back" onClick={this.handleCancel}>
              {t('EditItemMasterRequest.Close')}<CloseOutlined />
            </Button>,
            <Button key="Clear" onClick={this.clearpop}>
              {t('EditItemMasterRequest.Clear')} <ClearOutlined />
            </Button>,
            <Button
              key="Save"
              onClick={() => this.SaveUpdateUoMConfiguration()}
            >
              {t('EditItemMasterRequest.Save')}<SaveOutlined />
            </Button>,
          ]}
        >
          <Row gutter={16}>
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <Autocomplete
                  options={this.state.UoMTypeDropdownData}
                  defaultValue={this.state.UoMType}
                  onValueSelect={this.onSelectUoMType}
                  AutocompleteOnChange={this.UoMTypeAutoComplete}
                  aPICallRequired={true}
                  PrefixMinLenght={0}
                  key={this.state.UoMType}
                  label={t('EditItemMasterRequest.UoM_Type')}
                />
                <SearchOutlined className="Icon_Align" />
                <span className="required-label"></span>
              </div>
            </Col>
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <Autocomplete
                  options={this.state.UoMDropdownData}
                  defaultValue={this.state.UoM}
                  onValueSelect={this.onSelectUoM}
                  AutocompleteOnChange={this.UoMAutoComplete}
                  aPICallRequired={true}
                  PrefixMinLenght={0}
                  key={this.state.UoM}
                  label={t('EditItemMasterRequest.UoM')}
                />
                <SearchOutlined className="Icon_Align" />
                <span className="required-label"></span>
              </div>
            </Col>
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <input
                  type="text"
                  required
                  autoComplete="off"
                  name="UoMQty"
                 // maxLength={4}
                  value={this.state.UoMQty === 0 ? "" : this.state.UoMQty}
                  onChange={this.handleChange}
                 // disabled={this.state.UoMTypeID === 1 ? true : false}
                />
                <label>{t('EditItemMasterRequest.Qty_Per_UoM')}</label>
                <span className="required-label"></span>
              </div>
            </Col>
          </Row>
        </Modal>
      </div>
    );
  }
}
export default  withTranslation()(UnitofMeasurementConfiguration)