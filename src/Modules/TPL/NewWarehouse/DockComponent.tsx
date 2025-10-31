import React, { MouseEventHandler } from "react";
import { Table, Row, Col, Button, Tooltip, Modal } from "antd";
import {
  EditOutlined,
  FilePdfOutlined,
  PlusOutlined,
  SearchOutlined, ClearOutlined, CloseOutlined, SaveOutlined
} from "@ant-design/icons";
import { observer } from "mobx-react";
import { Service } from "../../../common/axiosSetup";
import { NewWarehouseService } from "./NewWarehouseService.service";
import { DropdownService } from "../../../common/Services/MasterDataAutoComplete/DropdownService.service";
import Autocomplete from "../../../common/AutoComplete/MerlinAutoComplete";
import StickyText from "../../../common/StickyText/StickyText";
import { LoginStoreCreation } from "../../General/Login/LoginStore.store";
import { IDockComponent, KeyValueData, DockListEntityObject, SaveUpdateDockinfoEntityObject } from './NewWarehouseUtils'
import { UserInfoEntity } from './../../General/Login/LoginUtils';
import { pageSizeOptions } from "../../../Auth/Api/Env";
import { Link } from "react-router-dom";
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from "../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service";
function onChange(pagination: any, filters: any, sorter: any, extra: any) {
  //console.log("params", pagination, filters, sorter, extra);
}

@observer
class DockComponent extends React.Component<any, IDockComponent> {
  Service: Service;
  DropdownServiceobj: DropdownService;
  WarehouseServiceObj: NewWarehouseService;
  CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
  Dock_Creation_Columns: any = [];
  handleOkDock: () => void;
  handleCancelDock: MouseEventHandler<HTMLElement> | undefined;
  columns: any = [];
  UserInfo: UserInfoEntity;
  myRef: React.RefObject<unknown>;
  constructor(props: any) {
    super(props);
    this.myRef = React.createRef();
    this.Service = new Service();
    this.DropdownServiceobj = new DropdownService();
    this.WarehouseServiceObj = new NewWarehouseService();
    this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.handleChange = this.handleChange.bind(this);
    this.state = {
      dropdownData: [],
      selectedKey: 0,
      DockListData: [],
      WarehouseID: 0,
      UserID: this.UserInfo.UserID,

      loadingDock: false,
      visibleDock: false,

      D_WarehouseID: this.props.WarehouseID,
      D_DockID: 0,
      D_DockName: "",
      D_DockNo: "",
      D_DockType: "",
      D_DockTypeID: 0,
      D_WareHouseName: this.props.Warehouse,

      sticky_show: false,
      sticky_type: "",
      sticky_title: "",
      sticky_message: "",
    };

    this.Dock_Creation_Columns = [
      { key: "1", title: `${this.props.t('Warehouse_Creation.Warehouse')}`, dataIndex: "WareHouseName" },
      { key: "2", title: `${this.props.t('Warehouse_Creation.Dock')}`, dataIndex: "DockNo" },
      { key: "3", title: `${this.props.t('Warehouse_Creation.Dock_Type')}`, dataIndex: "DockType" },
      {
        title: `${this.props.t('Warehouse_Creation.Dock_PDF')}`,
        dataIndex: "",
        key: "X",
        render: (text: any, record: any, index: any) => (
          <span>
            <Link target="_blank" to={`${`/Reports/BarCodeQRCode/BarCodeComponent`}/${record.DockNo}`}>
              <Tooltip placement="left" title={this.props.t('Warehouse_Creation.PDF')}>
                <FilePdfOutlined onClick={() => this.downloadPdf(record)} />
              </Tooltip>
            </Link>
          </span>
        ),
      },
      {
        title: `${this.props.t('Warehouse_Creation.Edit')}`,
        dataIndex: "",
        key: "x",
        render: (text: any, record: any, index: any) => (
          <span onClick={(event) => this.showModalDock(record)}>
            <Tooltip placement="left" title={this.props.t('Warehouse_Creation.Edit')}>
              <EditOutlined />
            </Tooltip>
          </span>
        ),
      },
    ];
    this.handleOkDock = () => {
      this.setState({
        loadingDock: false,
        visibleDock: false,
        sticky_show: false,
      });
    };

    this.handleCancelDock = () => {
      // 
      this.setState({
        D_DockID: 0,
        D_DockName: "",
        D_DockNo: "",
        D_DockType: "",
        D_DockTypeID: 0,
        visibleDock: false,
        sticky_show: false,
      });
    };
  }
  ///////////
  DocktTypeAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        D_DockTypeID: 0,
        D_DockType: "",
        dropdownData: [],
        sticky_show: false,
      });
    }
    let DocktTypeEntityObject = {};
    const res: any = await this.CommonAutoCompleteServicesObj.getDockTypesService(DocktTypeEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].DockTypeID, value: getData[i].DockType });
      }
    }
    this.setState({ dropdownData: tempData });
  };
  onSelectDockType = (data: KeyValueData[]) => {
    this.setState({ D_DockTypeID: data[0].key, D_DockType: data[0].value });
  };
  showModalDock = (record: any) => {

    if (record.DockID) {
      this.setState({
        D_DockID: record.DockID,
        D_DockNo: record.DockNo,
        D_DockName: record.DockName,
        D_DockType: record.DockType,
        D_DockTypeID: record.DockTypeID,
        visibleDock: true,
        sticky_show: false,
      });
    } else {
      this.setState({
        D_DockID: 0,
        D_DockNo: "",
        D_DockName: "",
        D_DockType: "",
        D_DockTypeID: 0,
        visibleDock: true,
        sticky_show: false,
      });
    }
  };

  async SaveUpdateDockinfo() {
    if (this.state.D_DockName === undefined || this.state.D_DockName === null || this.state.D_DockName === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Dock_StickyMsg.Please_Enter_Dock_Code')}`);
      return false;
    }
    if (this.state.D_DockTypeID === undefined || this.state.D_DockTypeID === null || this.state.D_DockTypeID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Dock_StickyMsg.Please_Select_Dock_Type')}`);
      return false;
    }
    var ind = this.state.DockListData.filter((item:any) =>  ( item.DockNo === this.state.D_DockName && item.DockID !== this.state.D_DockID))
    if(ind.length > 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Dock_StickyMsg.Dock_already_exists')}`);
      return false;
    }
    let SaveUpdateDockinfoEntityObject: any = {
      dockNo: this.state.D_DockName,
      dockName: this.state.D_DockName,
      dockTypeID: this.state.D_DockTypeID,
      warehouseID: this.state.D_WarehouseID,
      dockID: this.state.D_DockID,
    };
    const res: any = await this.WarehouseServiceObj.SaveUpdateDockinfo(SaveUpdateDockinfoEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result);
      var ID = Number(getData);
      if (ID === 1) {
        this.setState({ visibleDock: false });
        this.stickyText(true, "success", "Success", `${this.props.t('Dock_StickyMsg.Dock_Saved_Successfully')}`);
        setTimeout(() => {
            this.componentDidMount()
        } , 2000)        
      }
      else if (ID === 2) {
        this.setState({ visibleDock: true });
        this.stickyText(true,'warning', 'Warning', `${this.props.t('Dock_StickyMsg.please_enter_dockno_alpha_numeric')}`);
        this.componentDidMount();
        return false;
      }
      else if (ID === 3) {
        this.setState({ visibleDock: true });
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('Dock_StickyMsg.Dock_already_exists')}`);
        this.componentDidMount();
        return false;
      }
      else {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('Dock_StickyMsg.Error_while_creation')}`);
      }
    }
  }
  getDataFromSticky(show: boolean) {
    this.setState({ sticky_show: show });
  }
  stickyText(show: boolean, type: string, title: string, message: string) {
    this.setState({
      sticky_show: show,
      sticky_type: type,
      sticky_title: title,
      sticky_message: message,
    });
    return false;
  }

  downloadPdf = async (record: any) => {
    ;
    // let DockIDEntyityObject: any = {
    //   DockID: record.DockNo
    // };
    // const res: any = await NewWarehouseStoreCreation.getBarcodeStore(DockIDEntyityObject);
    // //console.log(res)
    //  
    // var pdf = new jsPDF("l", "pt", "a4");
    // var img = new Image()
    // //pdf.text(record.DockNo, 20, 10)
    // img.src = res;
    // pdf.addImage(img, 'png', 100, 100, 650, 280);
    // pdf.setFontSize(80);
    // pdf.text(record.DockNo, 300, 500);
    // pdf.save("table.pdf");

  }

  public handleChange = (e: any) => {
    if (e.target.name === "D_DockName") {
      const re = /^[A-Za-z]+$/; // allow alphabits
      const re1 = /^\S+$/; // not allow space
      if (e.target.value === "" || re.test(e.target.value) || re1.test(e.target.value)) {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
      }
    }
    else {
      this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
    }
  };
  clear_popup = () => {
    this.setState({
      D_DockID: 0,
      D_DockName: "",
      D_DockNo: "",
      D_DockType: "",
      D_DockTypeID: 0,
      visibleDock: true,
      sticky_show: false,
    });
  };
  async componentDidMount() {
    let DockListEntityObject: any = {
      AccountID: this.props.AccountID,
      WarehouseID: this.props.WarehouseID
    };
    const res: any = await this.WarehouseServiceObj.getDockListService(DockListEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result);
      if (getData.length) {
        this.setState({ DockListData: getData, D_WarehouseID: getData[0].WarehouseID, D_WareHouseName: getData[0].WareHouseName, });
      }
    }
  }
  public render() {
    const { t } = this.props;
    const { visibleDock } = this.state;
    const DockListData = this.state.DockListData;
    return (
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
        <Row>
          <Col span={21}></Col>
          <Col span={3} className="gutter-row button-alignment">
            <Button onClick={this.showModalDock}>
              {t('Warehouse_Creation.Create_Dock')} <PlusOutlined />
            </Button>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <Table
              rowKey="DockID"
              className="table-striped-rows"
              columns={this.Dock_Creation_Columns}
              dataSource={DockListData}
              onChange={onChange}
              pagination={{
                pageSizeOptions: pageSizeOptions,
                showSizeChanger: true,
                defaultPageSize: 25,
                hideOnSinglePage: DockListData !== undefined ? DockListData.length <= 25 ? true : false : true
              }}
            />
          </Col>
        </Row>
        <Modal
          visible={visibleDock}
          title={t('Warehouse_Creation.Add_Dock')}
          onOk={this.handleOkDock}
          onCancel={this.handleCancelDock}
          footer={[
            <Button key="back" onClick={this.handleCancelDock}>
              {t('Warehouse_Creation.Close')}<CloseOutlined />
            </Button>,
            <Button key="clear" onClick={this.clear_popup}>
              {t('Warehouse_Creation.Clear')} <ClearOutlined />
            </Button>,
            <Button key="save" onClick={() => this.SaveUpdateDockinfo()}>
              {t('Warehouse_Creation.Save')} <SaveOutlined />
            </Button>,
          ]}
        >
          <Row gutter={16} key="1">
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <input
                  type="text"
                  required
                  name="D_WareHouseName"
                  maxLength={20}
                  value={this.state.D_WareHouseName}
                  onChange={this.handleChange}
                  disabled
                />
                <label>{t('Warehouse_Creation.Warehouse')}</label>
              </div>
            </Col>
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <input
                  type="text"
                  required
                  name="D_DockName"
                  maxLength={10}
                  autoComplete="off"
                  value={this.state.D_DockName}
                  onChange={this.handleChange}
                />
                <label>{t('Warehouse_Creation.Dock')}</label>
                <span className="required-label"></span>
              </div>
            </Col>
            <Col className="gutter-row" span={8}>
              {visibleDock ? (
                <div className="divFlex">
                  <Autocomplete
                    options={this.state.dropdownData}
                    onValueSelect={this.onSelectDockType}
                    defaultValue={this.state.D_DockType}
                    AutocompleteOnChange={this.DocktTypeAutoComplete}
                    aPICallRequired={true}
                    PrefixMinLenght={0}
                    key={this.state.D_DockType}
                    label={t('Warehouse_Creation.Dock_Type')}
                  />
                  <SearchOutlined className="Icon_Align" />
                  <span className="required-label"></span>
                </div>
              ) : (
                <>test</>
              )}
            </Col>
          </Row>
        </Modal>
      </div>
    );
  }
}
export default withTranslation()(DockComponent)