import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Table, Card, Select } from 'antd';
import { PlusOutlined, PrinterOutlined, SearchOutlined } from '@ant-design/icons';
import { IKeyValueData } from '../../TPL/AccountList/AccountListUtils'
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { Adminstration } from '../../../common/Services/AdminstrationAutoComplete/AdministrationAutoComplete';
import { observer } from 'mobx-react';
import React from 'react';
import StickyText from '../../../common/StickyText/StickyText';
import { ContainerManagementDataStore } from './ContainerManagementStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import './../../../Css/RTRReports.css'
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import CreateConfirmationComponent from '../../../common/CreateConfirmation/CreateConfirmation';
import { ContainerManagementService } from './ContainerManagementService.service';
import {
  IMaterialType,
  ContainerDataEntityObject,
  GetContainerDataEntityObject,
  CreateContainerEntityObject
} from './ContainerManagementUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { LoadPrintScript } from './../../../common/PrintService/PrintService';
import { t } from 'i18next';

const { Content } = Layout;
const { Option } = Select;
declare global {
  interface Window {
    printLables(cmds: string): void;
    getPrintersListManually(): void;
  }
}

@observer
class ContainerManagement extends React.Component<any, IMaterialType> {
  columns: any = [];
  data: any = [];
  dropdownData: any = [];
  DropdownServiceobj: Adminstration;
  LableDropdownEntityObject: any = [];
  ContainerManagementServiceObj: ContainerManagementService;
  CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
  UserInfo: UserInfoEntity;
  constructor(props: any) {
    super(props);
    this.DropdownServiceobj = new Adminstration();
    this.ContainerManagementServiceObj = new ContainerManagementService();
    this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.state = {
      WHDropdownData: [],
      HTropdownData: [],
      LTropdownData: [],
      WareHouseID: 0,
      WHCode: '',
      visible: false,
      ContainerTypeID: 0,
      ContainerType: '',
      selectedRowKeys: [],
      PTypeID: 0,
      sticky_show: false,
      sticky_type: '',
      sticky_title: '',
      sticky_message: '',
      CreateMessage: '',
      CreateMessageTitle: '',
      CreateConfirmationShow: false,
      printdesc: "",
      tenantbarcodetypeid: 0,
      PalletPrint: [],
      NewOldOption: "",
      PalletTypeValue: 1,
      NewOldType: "",
      SelectedRowValues: [],
      PrintersDropdownData: [],
      PTypeID_Value: '1',
      SelectPrintType: "Use Default Printer",
      PrintersPort: 0,
      PrinterIP: "0",
      PrinterName: "",
      SeriesDropDown : [],
      SeriesTypeID: 0, 
      SeriesType: ''
    }
    this.columns = [
      { title: `${this.props.t('PalletManagement.Warehouse')}`, dataIndex: 'WHCode' },
      { title: `${this.props.t('PalletManagement.Handling_Type')}`, dataIndex: 'ContainerType' },
      { title: `${this.props.t('PalletManagement.Container')}`, dataIndex: 'CartonCode' },
      { title: `${this.props.t('PalletManagement.Pallet_Capacity')}`, dataIndex: 'PalletCapacity' },
    ];
  }
  ClearDropdownData = () => {
    this.setState({
      WHDropdownData: [],
      HTropdownData: [],
      LTropdownData: [],
      SeriesDropDown : [],
      sticky_show: false
    })
  }
  WarehouseAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ WareHouseID: 0, WHCode: '', ContainerTypeID: 0, ContainerType: '' })
      this.ClearDropdownData();
    }
    let ContainerDataEntityObject: ContainerDataEntityObject = {
      userid: this.UserInfo.UserID,
      prifix: prefix
    }
    const res: any = await this.DropdownServiceobj.GetWarehouseService(ContainerDataEntityObject);
    const getData = JSON.parse(res.data.result)
    const tempData = []
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
      }
    }
    this.setState({ WHDropdownData: tempData, sticky_show: false })
  }
  onSelectWarehouse = (data: IKeyValueData[]) => {

    this.setState({ WareHouseID: data[0].key, WHCode: data[0].value, sticky_show: false })
  }
  ContainerTypeAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ ContainerTypeID: 0, ContainerType: '' })
      this.ClearDropdownData();
    }
    let GetContainerTypesEntityObject: any = {
      prefix: ""
    }
    const res : any = await this.CommonAutoCompleteServicesObj.getContainerTypeService(GetContainerTypesEntityObject);
    var getData = JSON.parse(res.data.result)
    var tempData = []
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].ContainerTypeID, value: getData[i].ContainerType })
      }
    }
    this.setState({ HTropdownData: tempData })
  }
  onSelectContainerType = (data: IKeyValueData[]) => {
    this.setState({ ContainerTypeID: data[0].key, ContainerType: data[0].value })
  }
  LBAutoComplete = async (prefix: string) => {
    if (this.state.WareHouseID === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_warehouse'));
      return false;
    }
    if (prefix === "") {
      this.setState({ tenantbarcodetypeid: 0, printdesc: "", sticky_show: false });
    }
    this.ClearDropdownData();
    this.LableDropdownEntityObject = {
    };
    const res: any = await this.CommonAutoCompleteServicesObj.getBarCodeLabelDropdownService(
      this.LableDropdownEntityObject
    );
    var getData = JSON.parse(res.data.result);
    if (getData.length === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('PalletManagement_StickyMsg.Please_Add_Label_In_Warehouse')}`);
      return false;
    }
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].TenantBarcodeTypeID,
          value: getData[i].LB,
        });
      }
    }
    this.setState({ LTropdownData: tempData });
  };
  onSelectLabel = (data: IKeyValueData[]) => {
    this.setState({ tenantbarcodetypeid: data[0].key, printdesc: data[0].value, sticky_show: false });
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
  getDatafromChild(val: boolean) {
    this.setState({ sticky_show: val })
  }

  async GetDataBySearch() {
    this.setState({ sticky_show: false });
    if (this.state.WareHouseID === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_warehouse'));
      return false;
    }
    else if (this.state.ContainerTypeID === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_container_type'));
      return false;
    }
    let GetContainerDataEntityObject: GetContainerDataEntityObject = {
      warehouseId: this.state.WareHouseID,
      containerTypeID: this.state.ContainerTypeID,
      accountID: this.UserInfo.AccountID,
      SeriesTypeID : this.state.SeriesTypeID
    }
    const res: any = await ContainerManagementDataStore.getContainerDataStore(GetContainerDataEntityObject);
    if (res === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.No_data_found'));
      return false;
    }
  }
  async CreateContainerShow() {

    if (this.state.WareHouseID === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_warehouse'));
      return false;
    }
    else if (this.state.ContainerTypeID === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_container_type'));
      return false;
    }
    this.setState({
      CreateConfirmationShow: true,
      sticky_show: false,
      CreateMessage: this.props.t('PalletManagement_StickyMsg.Are_you_sure_you_want_to_create_25_records')
    })
  }
  SeriesTypeAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ SeriesTypeID : 0, SeriesType : '',sticky_show: false })
      this.ClearDropdownData();
    }
    let GetSeriesTypesEntityObject: any = {
      prefix: prefix
    }
    const res : any = await this.CommonAutoCompleteServicesObj.GetSeriesType(GetSeriesTypesEntityObject);
    var getData = JSON.parse(res.data.result)
    var tempData = []
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].SeriesTypeID, value: getData[i].SeriesType })
      }
    }
    this.setState({ SeriesDropDown: tempData })
  }
  onSelectSeriesType = (data: IKeyValueData[]) => {
    this.setState({ SeriesTypeID: data[0].key, SeriesType: data[0].value })
  }
  CreateContainer = async (createconfirmation: boolean) => {
    this.setState({ CreateConfirmationShow: false })
    if (createconfirmation) {
      let CreateContainerEntityObject: CreateContainerEntityObject = {
        warehouseId: this.state.WareHouseID,
        containerTypeID: this.state.ContainerTypeID,
        userID: this.UserInfo.UserID,
        accountID: this.UserInfo.AccountID,
      }
      const res: any = await ContainerManagementDataStore.CreateContainerDataStore(CreateContainerEntityObject);
      if (res.status === 200) {
        var getData = JSON.parse(res.data.result);
        if (getData === 1) {
          this.stickyText(true, 'success', 'Success', this.props.t('PalletManagement_StickyMsg.Successfully_25_Records_Created'));
          setTimeout(() => {
            this.setState({ visible: false, sticky_show: false })
            this.GetDataBySearch();
          }, 2000)
        }
        else {
          this.stickyText(true, 'warning', 'warning', "Error while Creating");
        }
      }
    }
  }
  onSelectChange = (selectedRowKeys: any, selectedRows: any) => {
    this.setState({ selectedRowKeys, sticky_show: false,SelectedRowValues:selectedRows });
  };
  SelectPrinterType = (event: any) => {
    if (event === "1") {
      this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_Default_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
    }
    else if (event === "2") {
      this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_installed_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
    }
    else if (event === "3") {
      this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_IPEthernet_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
    }
    else if (event === "4") {
      this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_JS_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
      window.getPrintersListManually()
    }
  }
  PrinterAutoComplete = async () => {
    let PrinterDropdownEntityObject = {
    };
    const res: any = await this.CommonAutoCompleteServicesObj.GetPrinterListService(PrinterDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].DeviceIP,
          value: getData[i].ClientResourceName,
        });
      }
    }
    this.setState({ PrintersDropdownData: tempData });
  }
  onSelectPrinter = (data: any) => {
    this.setState({ PrinterIP: data[0].key, PrinterName: data[0].value });
  }
  componentDidMount() {
    ContainerManagementDataStore.ClearaStore()
    document.title = "FalconWMS - Container Management";
    setTimeout(function () {
      LoadPrintScript()
    }, 3000);
  }
  print = async () => {
    var tempData = [];
    const PrinterValue: any = document.getElementById('lstPrinters');
    if (this.state.PTypeID === 2) {
      if (this.state.PrinterIP === "0") {
        this.stickyText(true, 'warning', 'Warning', "Please select Printer");
        return false;
      }
    }
    if (this.state.PTypeID === 3) {
      if (this.state.PrinterIP === "0") {
        this.stickyText(true, 'warning', 'Warning', "Please enter Printer IP Address");
        return false;
      }
      if (this.state.PrintersPort === 0) {
        this.stickyText(true, 'warning', 'Warning', "Please enter Printer Port Number");
        return false;
      }
    }
    if (this.state.PTypeID === 4) {
      if (PrinterValue.value === "List of Printers") {
        this.stickyText(true, 'warning', 'Warning', "Please select Printer");
        return false;
      }
    }
    const length = this.state.selectedRowKeys.length
    if (this.state.NewOldOption === "2") {
      if (this.state.WareHouseID === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_warehouse'));
        return false;
      }
      else if (this.state.ContainerTypeID === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_container_type'));
        return false;
      }
      else if (this.state.printdesc === "") {
        this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_Label_type'));
        return false;
      }
      else if (this.state.PalletPrint.length === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_enter_container_no'));
        return false;
      }
      tempData.push({ "containerCode": this.state.PalletPrint })
      let PrintEntityObject: any = {
        containerCode: tempData,
        ipaddress: this.state.PrinterIP.toString(),
        printername: this.state.PrinterName,
        containerType: this.state.ContainerType,
        tenantid: this.UserInfo.TenantID,
        printertype: this.state.PTypeID,
        port: this.state.PrintersPort,
        IsOldPallet: 1,
        HandlingTypeID : this.state.ContainerTypeID
      }
      if (this.state.PTypeID !== 4) {
        const res: any = await this.ContainerManagementServiceObj.NewtworkPrintService(PrintEntityObject);
        if (res.data.isError || res.data.entityObject === '') {
          this.stickyText(true, 'error', 'Error', `${this.props.t('Location_StickyMsg.Error_while_printing')}`);
          return false;
        }
        if (res?.data?.result?.includes('Error')) {
          this.stickyText(true, 'error', 'Error', res.data.result.split(':')[1]);
          return false;
        }
        else {
          this.stickyText(true, 'success', 'Success', `${this.props.t('Location_StickyMsg.Successfully_printed')}`);
        }
      }
      else {
        const res: any = await this.ContainerManagementServiceObj.JSPrintService(PrintEntityObject);
        if (res.data.isError || res.data.entityObject === '') {
          this.stickyText(true, 'error', 'Error', `${this.props.t('CurrentStockReport_StickyMsg.Error_while_printing')}`);
          return false;
        }
        else {
          var PrintCMD = res.data.result;
          window.printLables(PrintCMD);
          this.stickyText(true, 'success', 'Success', `${this.props.t('CurrentStockReport_StickyMsg.Successfully_printed')}`);
        }
      }
    }
    else {
      for (let i = 0; i < length; i++) {
        tempData.push({ "containerCode": this.state.SelectedRowValues[i].CartonCode })
      }
      if (this.state.WareHouseID === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_warehouse'));
        return false;
      }
      else if (this.state.ContainerTypeID === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_container_type'));
        return false;
      }
      else if (this.state.printdesc === "") {
        this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_Label_type'));
        return false;
      }
      else if (this.state.selectedRowKeys.length === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_at_least_one_container'));
        return false;
      }
      let PrintEntityObject: any = {
        containerCode: tempData,
        ipaddress: this.state.PrinterIP.toString(),
        printername: this.state.PrinterName,
        containerType: this.state.ContainerType,
        tenantid: this.UserInfo.TenantID,
        printertype: this.state.PTypeID,
        port: this.state.PrintersPort,
        IsOldPallet: 0,
        HandlingTypeID : this.state.ContainerTypeID
      }
      if (this.state.PTypeID !== 4) {
        const res: any = await this.ContainerManagementServiceObj.NewtworkPrintService(PrintEntityObject);
        if (res.data.isError || res.data.entityObject === '') {
          this.stickyText(true, 'error', 'Error', `${this.props.t('Location_StickyMsg.Error_while_printing')}`);
          return false;
        }
        else {
          this.stickyText(true, 'success', 'Success', `${this.props.t('Location_StickyMsg.Successfully_printed')}`);
        }
      }
      else {
        const res: any = await this.ContainerManagementServiceObj.JSPrintService(PrintEntityObject);
        if (res.data.isError || res.data.entityObject === '') {
          this.stickyText(true, 'error', 'Error', `${this.props.t('CurrentStockReport_StickyMsg.Error_while_printing')}`);
          return false;
        }
        else {
          var PrintCMD = res.data.result;
          window.printLables(PrintCMD);
          this.stickyText(true, 'success', 'Success', `${this.props.t('CurrentStockReport_StickyMsg.Successfully_printed')}`);
        }
      }
    }
    setTimeout(() => {
      this.GetDataBySearch()
    }, 3000)
  }
  printerror = () => {
    if (this.state.WareHouseID === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_warehouse'));
      return false;
    }
    else if (this.state.ContainerTypeID === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_container_type'));
      return false;
    }
    else {
      this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_Click_on_search_button'));
      return false;
    }
  }
  public handleChange = (e: any) => {
    var input = e.target.value.replace(/  +/g, ' ');
    if (input === ' ') {
      input = '';
    }
    else {
      this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
    }

  }
  NewOldType = (e: any) => {
    this.setState({ NewOldOption: e, sticky_show: false,PalletPrint:"" });
  }
  public render() {
    //  
    const { ContainerManagementData } = ContainerManagementDataStore
    const { selectedRowKeys } = this.state;
    const rowSelection = { selectedRowKeys, onChange: this.onSelectChange };
    return (
      <div>
        <Content>
          <div className="site-layout-background layout_height" >
            <>
              {
                this.state.CreateConfirmationShow ?
                  <CreateConfirmationComponent
                    display={this.state.CreateConfirmationShow}
                    CreateMessageTitle={this.state.CreateMessageTitle}
                    CreateMessage={this.state.CreateMessage}
                    sendData={this.CreateContainer}
                  />
                  :
                  <></>
              }
              {
                this.state.sticky_show ?
                  <StickyText
                    display={this.state.sticky_show}
                    sticky_type={this.state.sticky_type}
                    sticky_title={this.state.sticky_title}
                    sticky_message={this.state.sticky_message}
                    sendData={this.getDatafromChild}
                    key={this.state.sticky_title}
                  />
                  :
                  <></>
              }
            </>
            <Card>
              <div className="NavBar">
                <Row gutter={24}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.WHDropdownData}
                        onValueSelect={this.onSelectWarehouse}
                        AutocompleteOnChange={this.WarehouseAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        defaultValue={this.state.WHCode}
                        key={this.state.WHCode}
                        label={this.props.t('PalletManagement.Warehouse')} />
                      <span className="required-label"></span>
                      <SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.HTropdownData}
                        onValueSelect={this.onSelectContainerType}
                        AutocompleteOnChange={this.ContainerTypeAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        defaultValue={this.state.ContainerType}
                        key={this.state.ContainerType}
                        label={this.props.t('PalletManagement.Handling_Type')} />
                      <span className="required-label"></span>
                      <SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.SeriesDropDown}
                        onValueSelect={this.onSelectSeriesType}
                        AutocompleteOnChange={this.SeriesTypeAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        defaultValue={this.state.SeriesType}
                        key={this.state.SeriesType}
                        label={this.props.t('PalletManagement.Series_Type')} />
                      <SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row button-alignment NavBar" span={6} >
                    <Button onClick={() => this.GetDataBySearch()}>{this.props.t('PalletManagement.Search')} <SearchOutlined /></Button>
                    <Button onClick={() => this.CreateContainerShow()}>{this.props.t('PalletManagement.New')} <PlusOutlined /></Button>
                  </Col>
                </Row >
              </div>
              {/* <div className="NavBar"> */}
                <Row gutter={18} >
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Select value={this.state.SelectPrintType}
                        defaultValue={this.state.PTypeID_Value}
                        key={this.state.PTypeID_Value}
                        style={{ width: 120 }}
                        onChange={(event) => this.SelectPrinterType(event)}
                        getPopupContainer={(trigger: any) => trigger.parentElement}
                      >
                        <Option value="1">Use Default Printer</Option>
                        <Option value="2">Use an installed Printer</Option>
                        <Option value="3">Use an IP/Ethernet Printer</Option>
                        <Option value="4">Use JS Printer</Option>
                      </Select>
                      <label className="required-label-dropdown-label">Printer</label>
                    </div>
                  </Col>
                  {
                    this.state.PTypeID === 2 ?
                      <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                          <Autocomplete
                            options={this.state.PrintersDropdownData}
                            onValueSelect={this.onSelectPrinter}
                            defaultValue={this.state.PrinterName === null ? "" : this.state.PrinterName}
                            AutocompleteOnChange={this.PrinterAutoComplete}
                            aPICallRequired={true}
                            PrefixMinLenght={0}
                            key={this.state.PrinterName}
                            label={t('RTReport.List_of_Printers')}
                          />
                          <SearchOutlined className="Icon_Align" />
                          <span className="required-label"></span>
                        </div>
                      </Col>
                      :
                      null
                  }
                  {
                    this.state.PTypeID === 3 ?
                      <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                          <input type="text" required
                            name="PrinterIP"
                            autoComplete="off"
                            onChange={this.handleChange}
                            value={this.state.PrinterIP === "0" ? '' : this.state.PrinterIP}
                          />
                          <label>Printer's IP Address:</label>
                          <span className="required-label"></span>
                        </div>
                      </Col>
                      :
                      null
                  }
                  {
                    this.state.PTypeID === 3 ?
                      <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                          <input type="text" required
                            name="PrintersPort"
                            autoComplete="off"
                            onChange={this.handleChange}
                            value={this.state.PrintersPort === 0 ? '' : this.state.PrintersPort}
                          />
                          <label>Printer's Port:</label>
                          <span className="required-label"></span>
                        </div>
                      </Col>
                      :
                      null
                  }
                  {
                    this.state.PTypeID === 4 ?
                      <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                          <select id="lstPrinters">
                            <option >{t('MaterialMasterList.List_of_Printers')}</option>
                          </select>
                          <label className="required-label-dropdown-label">Printer</label>
                          <span className="required-label"></span>
                        </div>
                      </Col>
                      :
                      null
                  }
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.LTropdownData}
                        onValueSelect={this.onSelectLabel}
                        defaultValue={this.state.printdesc}
                        AutocompleteOnChange={this.LBAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key="printdesc"
                        label={this.props.t('MaterialMasterList.Label_Type')}
                      />
                      <SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                </Row>
              {/* </div> */}

              {ContainerManagementData.length <= 0 ? <></> :
                <>
                  <Row>
                    <Col span={24}>
                      <Table
                        rowKey="CartonCode"
                        className="table-striped-rows"
                        columns={this.columns}
                        rowSelection={rowSelection}
                        dataSource={ContainerManagementData}
                        pagination={{
                          pageSizeOptions: pageSizeOptions,
                          showSizeChanger: true,
                          defaultPageSize: 25,
                          hideOnSinglePage: ContainerManagementData !== undefined ? ContainerManagementData.length <= 25 ? true : false : true
                        }}
                      />
                    </Col>
                  </Row>
                  <div className="NavBar">
                    <Row gutter={24}>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                          <select
                            onChange={(event) => this.NewOldType(event.target.value)}
                            value={this.state.NewOldOption}
                          >
                            <option value="1" >{this.props.t('PalletManagement.New_Pallet')}</option>
                            <option value="2" >{this.props.t('PalletManagement.Old_Pallet')}</option>
                          </select>
                        </div>
                      </Col>
                      <Col className="gutter-row" span={6}>
                        {
                          (this.state.NewOldOption === "2") ?

                            <div className="divFlex">
                              <input type="text" required
                                autoComplete="off"
                                name='PalletPrint'
                                maxLength={30}
                                value={this.state.PalletPrint}
                                onChange={this.handleChange}
                              />
                              <label>{this.props.t('PalletManagement.Container')}</label>
                              <span className="required-label"></span>
                            </div>
                            :
                            ""
                        }
                      </Col>
                      <Col className="gutter-row" span={10}></Col>
                      {ContainerManagementData.length !== 0 ?
                        <Col span={2}>
                          <Button className="NavBar" onClick={this.print}>{this.props.t('PalletManagement.Print')} <PrinterOutlined /></Button>
                        </Col> : <Col span={2}>
                          <Button className="NavBar" onClick={this.printerror}>{this.props.t('PalletManagement.Print')} <PrinterOutlined /></Button>
                        </Col>
                      }
                    </Row >
                  </div>
                </>
              }
            </Card>
          </div>
        </Content>
      </div>
    );
  }
}

export default withTranslation()(ContainerManagement);