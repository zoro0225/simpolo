import React, { Component } from 'react';
import { Layout, Row, Col, Button, Table, Card } from 'antd';
import { SearchOutlined, SaveOutlined } from '@ant-design/icons';
import { withTranslation } from 'react-i18next';
import { Content } from 'antd/lib/layout/layout';
import StickyText from '../../../common/StickyText/StickyText';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import {
  IStockPosting,
} from './StockPostingUtils';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { IKeyValueData, UserInfoEntity } from '../../General/Login/LoginUtils';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { StockPostingService } from './StockPostingService.service'

class StockPosting extends Component<any, IStockPosting> {
  data: any = [];
  UserInfo: UserInfoEntity;
  CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
  StockPostingServiceObj: StockPostingService;
  constructor(props: any) {
    super(props);
    this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
    this.StockPostingServiceObj = new StockPostingService();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.state = {
      InwardNumberDropDown: [],
      SKUDropdownData: [],
      LocationDropdownData: [],
      selectedRowKeys: [],
      POHeaderID: 0,
      PONumber: "",
      MaterialMasterID: 0,
      MCode: '',
      StorageLocationID: 0,
      SLOC: '',
      sticky_show: false,
      sticky_type: '',
      sticky_title: '',
      sticky_message: '',
      SearchData: [],
      columns: []
    }
  }
  setColumns = () => {
    this.setState({
      columns: [
        { title: `${this.props.t('StockPosting.SKU')}`, dataIndex: 'SKU' },
        { title: `${this.props.t('StockPosting.Batch_No')}`, dataIndex: 'Batch#' },
        { title: `${this.props.t('StockPosting.Project_Ref')}`, dataIndex: 'ProjectRefNo' },
        { title: `${this.props.t('StockPosting.PO_Number')}`, dataIndex: 'PONumber' },
        { title: `${this.props.t('StockPosting.Total_Qty')}`, dataIndex: 'QoH' },
        { title: `${this.props.t('StockPosting.Location')}`, dataIndex: 'Bin' },
        { title: `${this.props.t('StockPosting.Carton')}`, dataIndex: 'CartonCode' },
        { title: `${this.props.t('StockPosting.From_SLoc')}`, dataIndex: 'SLoc' },
        {
          title: `${this.props.t('StockPosting.Quantity')}`,
          dataIndex: 'Qty',
          render: (text: any, record: any) =>
            <input type='text' min="0" className='table_input_text'
              value={text === null || text === undefined || text === '' ? '' : text}
              onChange={(e) => { this.handleChangeQty(e, record) }}
            />
        }
      ]
    })
  }
  handleChangeQty(e: any, record: any) {
    var input = e.target.value.replace(/  +/g, ' ');
    var tempData = Object.assign([], this.state.SearchData)
    let index = tempData.findIndex((data: any) => data.index === record.index)
    // var Qty = Number(e.target.value);
    // var actQty = Number(tempData[index].QoH);

    // if (e.target.value === "0") {
    //   tempData[index].Qty = "0";
    //   this.setState({ ...this.state, SearchData: tempData, sticky_show: false });
    // }
    // else if (e.target.value === "") {
    //   tempData[index].Qty = "";
    //   this.setState({ ...this.state, SearchData: tempData, sticky_show: false });
    // }
    // else if (Qty > actQty) {
    //   this.stickyText(true, 'warning', 'warning', "Quantity Exceeded");
    //   this.setState({ SearchData: tempData })
    //   return false
    // }
    // else {
    //   tempData[index].Qty = Qty;
    //   this.setState({ ...this.state, SearchData: tempData, sticky_show: false });
    // }
    const re = /^\d{0,5}(\.\d{0,2})?$/;  // /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
    if (e.target.value === "0") {
      tempData[index].Qty = "0";
      this.setState({ ...this.state, SearchData: tempData, sticky_show: false });
    }
    else if (e.target.value === "" || re.test(e.target.value)) {
      if (tempData[index].QoH < Number(e.target.value)) {
        this.stickyText(true, 'warning', 'warning', "Quantity exceeded");
        return false
      }
      else {
        tempData[index].Qty = input
        this.setState({ ...this.state, SearchData: tempData, sticky_show: false });
      }
    }
    this.setColumns()
  }
  PONumberDataAutoComplete = async (prefix: string) => {
    let InwardNumberDataEntityObject: any = {
      prefix: prefix,
      accountID: this.UserInfo.AccountID,
      tenantID: this.UserInfo.TenantID,
      logTenantID: this.UserInfo.TenantID
    }
    const res: any = await this.CommonAutoCompleteServicesObj.GetPONumbersDataService(InwardNumberDataEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result).Table;
      var tempData = [];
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
  onSelectPONumber = (data: IKeyValueData[]) => {
    this.setState({ POHeaderID: data[0].key, PONumber: data[0].value })
    // this.ClearDropdownData();
  }
  MCodeAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ MaterialMasterID: 0, MCode: '' })
      // this.ClearDropdownData();
    }
    let GetMCodeEntityObject: any = {
      Prefix: prefix,
      POHeaderID: this.state.POHeaderID
    }
    const res: any = await this.CommonAutoCompleteServicesObj.GetMCodesBasedOnPOService(GetMCodeEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result)
      var tempData = []
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
      }
      this.setState({ SKUDropdownData: tempData })
    }
  }
  onSelectMCode = (data: any) => {
    this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
  }
  LocationAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ StorageLocationID: 0, SLOC: '' })
      // this.ClearDropdownData();
    }
    let GetLocationEntityObject: any = {
      Prefix: prefix,
    }
    const res: any = await this.CommonAutoCompleteServicesObj.GetStorageLocationForStockPostingService(GetLocationEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result)
      var tempData = []
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].StorageLocationID, value: getData[i].SLOC })
      }
      this.setState({ LocationDropdownData: tempData })
    }
  }
  onSelectLocation = (data: any) => {
    this.setState({ StorageLocationID: data[0].key, SLOC: data[0].value })
  }
  async GetDataBySearch() {
    this.setState({ ...this.state, SearchData: [], selectedRowKeys: [], sticky_show: false })
    if (this.state.POHeaderID === 0) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('StockPosting_StickyMsg.Please_Select_PO_Number'));
      return false;
    }
    // else if (this.state.MaterialMasterID === 0) {
    //   this.stickyText(true, 'error', 'Error', this.props.t('StockPosting_StickyMsg.Please_Select_SKU'));
    //   return false;
    // }
    let GetStockPostingObject: any = {
      poHeaderID: this.state.POHeaderID,
      mmid: this.state.MaterialMasterID,

    }
    const res: any = await this.StockPostingServiceObj.getDataService(GetStockPostingObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result);
      if (getData.length === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.No_data_found'));
        return false;
      }
      else {
        for (var i = 0; i < getData.length; i++) {
          getData[i].index = i + 1;
          getData[i].Qty = 0;
        }
        this.setState({ ...this.state, SearchData: getData, sticky_show: false })
      }
    }
    this.setColumns()
  }
  Save = async () => {
    var len = this.state.selectedRowKeys.length;
    var tempData = this.state.SearchData;
    var keys = this.state.selectedRowKeys;
    if (!len) {
      this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturns_StickyMsg.Please_select_at_least_one_Material'));
      return false;
    }
    if (this.state.StorageLocationID === 0) {
      this.stickyText(true, 'warning', 'Warning', "Please select storage location");
      return false;
    }
    var temp: any = [];
    let ind = 0
    for (let i = 0; i < len; i++) {
      ind = tempData.findIndex((data: any) => data.index === this.state.selectedRowKeys[i])
      if (ind > -1) {
        temp.push({
          "qty": tempData[ind].Qty,
          "totalQty": tempData[ind].QoH,
          "toSlocID": this.state.StorageLocationID.toString(),
          "fromSLoc": tempData[ind].SLoc,
          "batchNo": tempData[ind]['Batch#'],
          "sku": tempData[ind].SKU,
          "poNumber": tempData[ind].PONumber,
          "location": tempData[ind].Bin,
          "carton": tempData[ind].CartonCode,
          "ProjectRefNo": tempData[ind].ProjectRefNo,
        })
      }
    }
    let index = temp.findIndex((data: any) => data.Qty === 0 || data.Qty === '' || data.Qty === '0')
    if (index > -1) {
      this.stickyText(true, 'warning', 'Warning', 'Please enter quantity for selected row_s');
      return false;
    }
    var SaveStockPostingObject = {
      "userID": this.UserInfo.UserID,
      "poNumber": this.state.SearchData[0].PONumber,
      "xmlpost": temp
    }
    const res: any = await this.StockPostingServiceObj.saveDataService(SaveStockPostingObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result);
      if (getData.length === 0) {
        this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.No_data_found'));
        return false;
      }
      else if (getData[0].S === "-1" || getData[0].S === "0") {
        this.stickyText(true, 'warning', 'Warning', "Internal error");
        return false;
      }
      else {
        this.stickyText(true, 'success', 'success', `"Created successfully TR.no. "${getData[0].S}.`);
        setTimeout(() => {
          this.props.history.push(`${`/Orders/HouseKeeping/FastMovingLocsTransfer`}`)
          this.GetDataBySearch();
        }, 3000)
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
  getDatafromChild(val: boolean) {
    this.setState({ sticky_show: val })
  }
  onSelectChange = (selectedRowKeys: any) => {
    this.setState({ selectedRowKeys, sticky_show: false });
  };
  componentDidMount() {
    document.title = "FalconWMS - Stock Posting";
  }
  public render() {
    const { selectedRowKeys, SearchData } = this.state;
    const rowSelection = { selectedRowKeys, onChange: this.onSelectChange };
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
                        options={this.state.InwardNumberDropDown}
                        onValueSelect={this.onSelectPONumber}
                        defaultValue={this.state.PONumber}
                        AutocompleteOnChange={this.PONumberDataAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.PONumber}
                        label={this.props.t('StockPosting.PO_Number')} />
                      <span className="required-label"></span>
                      <SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.SKUDropdownData}
                        onValueSelect={this.onSelectMCode}
                        AutocompleteOnChange={this.MCodeAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        defaultValue={this.state.MCode}
                        key={this.state.MCode}
                        label={this.props.t('StockPosting.SKU')} />
                      {/* <span className="required-label"></span> */}
                      <SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row button-alignment NavBar" span={12} >
                    <Button onClick={() => this.GetDataBySearch()}>{this.props.t('StockPosting.Search')} <SearchOutlined /></Button>
                  </Col>
                </Row >
              </div>
              <Row>
                <Col span={24}>
                  <Table
                    rowKey="index"
                    className="table-striped-rows"
                    columns={this.state.columns}
                    rowSelection={rowSelection}
                    dataSource={SearchData}
                    pagination={{
                      //pageSizeOptions: pageSizeOptions,
                      showSizeChanger: true,
                      defaultPageSize: 25,
                      hideOnSinglePage: SearchData !== undefined ? SearchData.length <= 25 ? true : false : true
                    }}
                  />
                </Col>
              </Row>

              <Row gutter={16}>
                <Col className="gutter-row" span={6}>
                  <div className="divFlex">
                    <Autocomplete
                      options={this.state.LocationDropdownData}
                      onValueSelect={this.onSelectLocation}
                      AutocompleteOnChange={this.LocationAutoComplete}
                      aPICallRequired={true}
                      PrefixMinLenght={0}
                      defaultValue={this.state.SLOC}
                      key={this.state.SLOC}
                      label={this.props.t('StockPosting.To_Storage_Location')} />
                    <span className="required-label"></span>
                    <SearchOutlined className="Icon_Align" />
                  </div>
                </Col>
                <Col className="gutter-row button-alignment NavBar" span={6} >
                  <Button onClick={() => this.Save()}>{this.props.t('StockPosting.Save')} <SaveOutlined /></Button>

                </Col>
              </Row>

            </Card>
          </div>
        </Content>
      </div>
    );
  }
}

export default withTranslation()(StockPosting);