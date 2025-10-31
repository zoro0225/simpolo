import { Button, Card, Col, Popover, Row } from 'antd';
import { Content } from 'antd/lib/layout/layout';
import { observer } from 'mobx-react';
import { Component } from 'react';
import { Service } from '../../../common/axiosSetup';
import './VehicleDashboard.css';
import { VehicleDashboardService } from './VehicleDashboardService.service';
import { IKeyValueData, UserInfoEntity } from '../../General/Login/LoginUtils';
import { VehicleDashboardUtils } from './VehicleDashboardUtils';
import { LoginStoreCreation } from '../Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import docking from './../../../Assets/Images/VehicleDashboardIcons/docking.svg';
import vehicle from './../../../Assets/Images/VehicleDashboardIcons/vehicle.svg';
import vehicle1 from './../../../Assets/Images/VehicleDashboardIcons/vehicle1.svg';
import gate_in from './../../../Assets/Images/VehicleDashboardIcons/gate_in.svg';
import gate_out from './../../../Assets/Images/VehicleDashboardIcons/gate_out.svg';
import freight_company from './../../../Assets/Images/VehicleDashboardIcons/freight_company.svg';
import VType from './../../../Assets/Images/VehicleDashboardIcons/type.svg';
import driver_number from './../../../Assets/Images/VehicleDashboardIcons/driver_number.svg';
import in_time from './../../../Assets/Images/VehicleDashboardIcons/in_time.svg';
import waiting_time from './../../../Assets/Images/VehicleDashboardIcons/waiting_time.svg';
import out_time from './../../../Assets/Images/VehicleDashboardIcons/out_time.svg';
import Docking from './../../../Assets/Images/VehicleDashboardIcons/docking.svg';
import Status from './../../../Assets/Images/VehicleDashboardIcons/Status.svg';
import Picking_Status from './../../../Assets/Images/VehicleDashboardIcons/picking_status.svg';
import Loading_Point from './../../../Assets/Images/VehicleDashboardIcons/loading_point.svg';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { SearchOutlined } from "@ant-design/icons";
import { LoadDashBoardStoreCreation } from '../Dashboard/DashboardStore.store';
import { DashBoardEntityObject, LoadDashBoardServiceEntityObj } from "./../Dashboard/DashboardUtils";
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { t } from 'i18next';
import { withTranslation } from 'react-i18next';

// import { pageSizeOptions } from '../../../Auth/Api/Env';

@observer
class VehicleDashboard extends Component<any, VehicleDashboardUtils> {
    data: any = [];
    Service: Service;
    VehicleDashboardServiceobj: VehicleDashboardService;
    DropdownServiceobj: CommonAutoCompleteServices;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.VehicleDashboardServiceobj = new VehicleDashboardService();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            Vehicle: "",
            Type: "",
            FreiCompany: "",
            Contact: 0,
            Dock: "",
            GateIn: "",
            Waiting: "",
            Docking: "",
            Status: "",
            TableData: [],
            TableData1: [],
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            AvailableDocksData: [],
            dropdownData: [],
            WarehouseID: 0,
            warehouse: '',
            VehicleRegNoDropdownData: [],
            LoadingPointDropdownData: [],
            NoOfWarehouses: [],
            DockID: 0,
            DockName: '',
            DockDropdownData: [],
            VehicleRegNo: '',
            LoadingPointID: 0,
            LoadingPoint: "",
            TokenNumber : "",
            TokenNumberDropdownData : []
        }
    }
    getDataFromSticky(show: boolean) {

        this.setState({ sticky_show: show })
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

    DashBoardAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ dropdownData: [] });
        }
        let DashBoardEntityObject: DashBoardEntityObject = {
            "prefix": prefix,
            "userid": this.UserInfo.UserID
        };
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(
            DashBoardEntityObject
        );
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ dropdownData: tempData });
    };

    onSelectDashBOard = (data: any[]) => {
        this.setState({ WarehouseID: data[0].key, warehouse: data[0].value });
    };
    VehicleAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ VehicleRegNo: '' });
        }
        this.ClearDropdownData();
        let VehicleEntityObject = {
            IsInbound: 0
        }
        const res: any = await this.DropdownServiceobj.GetVehicleListService(VehicleEntityObject);
        var getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.No_Data_Found')}`);
            return false;
        }
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].InboundDockId, value: getData[i].VehicleNo })
            }
        }
        this.setState({ VehicleRegNoDropdownData: tempData, sticky_show: false });
    }
    onSelectVehicle = (data: any) => {
        this.setState({ VehicleRegNo: data[0].value })
        this.ClearDropdownData();
    }
    LoadingPointAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ LoadingPoint: '', LoadingPointID: 0 })
        }
        this.ClearDropdownData();
        let TenantEntityObject = {
            "prefix": prefix,
            "loginaccountid": this.UserInfo.AccountID,
            "logintenantid": this.UserInfo.TenantID,
            "warehouseid": this.state.WarehouseID
        }
        const res: any = await this.DropdownServiceobj.getLoadingPointsService(TenantEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            if (getData.length === 0) {
                this.stickyText(true, 'error', 'Error', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
            }
            else {
                var tempData: any = [];
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].LoadingPointID, value: getData[i].LoadingPoint })
                }
                this.setState({ LoadingPointDropdownData: tempData, sticky_show: false });
            }
        }
    }

    onSelectLoadingPoint = (data: any) => {
        this.setState({ LoadingPointID: data[0]?.key, LoadingPoint: data[0]?.value })
        this.ClearDropdownData();
    }
    TokenNumberAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ TokenNumber: '' })
        }
        this.ClearDropdownData();
        let TenantEntityObject = {
            "prefix": prefix,
            "loginaccountid": this.UserInfo.AccountID,
            // "logintenantid": this.state.TenantID,
            "warehouseid": this.state.WarehouseID
        }
        const res: any = await this.DropdownServiceobj.getTokenNumberService(TenantEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
            }
            else {
                var tempData: any = [];
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({
                        key: i + 1,
                        value: getData[i].TokenNumber
                    });
                }
                this.setState({ TokenNumberDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectTokenNumber = (data: any) => {
        this.setState({ TokenNumber: data[0]?.value })
        this.ClearDropdownData();
    }
    DocksAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ DockID: 0, DockName: '' });
        }
        this.ClearDropdownData();
        let DocksEntityObject = {
            Warehouseid: this.state.WarehouseID,
            IsInbound: 0
        }
        const res: any = await this.DropdownServiceobj.GetDocksService(DocksEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.No_Data_Found')}`);
            return false;
        }
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].DockID, value: getData[i].DockName })
            }
        }
        this.setState({ DockDropdownData: tempData, sticky_show: false });
    }
    onSelectDocks = (data: IKeyValueData[]) => {
        this.setState({ DockID: data[0].key, DockName: data[0].value })
        this.ClearDropdownData();
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            VehicleRegNoDropdownData: [],
            DockDropdownData: [],
            TokenNumberDropdownData : [],
            LoadingPointDropdownData : []
        })
    }
    async GetDashBoard_on_Search() {
        let VehicleDesignEntityObject: any = {
            WareHouseid: this.state.WarehouseID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID,
            VehicleNo: this.state.VehicleRegNo,
            DockId: this.state.DockID,
            LoadingPointId: this.state.LoadingPointID,
            TokenNumber : this.state.TokenNumber
        }
        const res: any = await this.VehicleDashboardServiceobj.getVehicleDesignService(VehicleDesignEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result)
            if (!getData.Table.length) {
                this.stickyText(true, 'warning', 'Warning', 'No Data Found');
                this.setState({ TableData: [] })
            }
            else {
                this.setState({ TableData: getData.Table, sticky_show: false })
            }
        }
    }
    componentDidMount = async () => {
        document.title = "FalconWMS - Dock Dashboard";
        var NoOfWarehouses: any = this.UserInfo.Warehouses?.split(',')
        this.setState({ NoOfWarehouses: NoOfWarehouses })
        if (NoOfWarehouses.length > 1) {
            let DashBoardEntityObject: DashBoardEntityObject = {
                "prefix": "",
                "userid": this.UserInfo.UserID
            };
            const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(
                DashBoardEntityObject
            );
            var getWHData = JSON.parse(res.data.result);
            if (res.status === 200) {
                for (var i = 0; i < getWHData.length; i++) {
                    if (getWHData[i].WarehouseID === parseInt(NoOfWarehouses[0])) {
                        this.setState({ warehouse: getWHData[i].warehouse })
                        this.forceUpdate()
                    }
                }
            }
        }
        var CurrentWarehouse = NoOfWarehouses.length > 1 ? NoOfWarehouses[0] : this.UserInfo.Warehouses
        this.setState({ ...this.state, WarehouseID: NoOfWarehouses.length > 1 ? 0 : Number(CurrentWarehouse) });
        let VehicleDesignEntityObject: any = {
            WareHouseid: CurrentWarehouse,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID,
            LoadingPointId: this.state.LoadingPointID
        }
        const res: any = await this.VehicleDashboardServiceobj.getVehicleDesignService(VehicleDesignEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result)
            if (!getData.Table.length) {
                this.stickyText(true, 'warning', 'Warning', 'No Data Found');
                this.setState({ TableData: [] })
            }
            else {
                this.setState({ TableData: getData.Table, sticky_show: false })
            }
        }
    }
    render() {
        const { TableData, TableData1 } = this.state;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height">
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
                        <Card style={{ margin: "0 0px 15px 0px" }}>
                            <Row gutter={16}>
                                {/* <Col className="gutter-row Dashboard-card-col" span={5}>
                                    <span style={{ fontSize: "20px", fontWeight: "bold" }}>
                                        Yard Control Tower
                                    </span>
                                </Col> */}
                                <Col className="gutter-row Dashboard-card-col" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.dropdownData}
                                            onValueSelect={this.onSelectDashBOard}
                                            defaultValue={this.state.warehouse}
                                            AutocompleteOnChange={this.DashBoardAutoComplete}
                                            PrefixMinLenght={0}
                                            key={this.state.warehouse}
                                            aPICallRequired={true}
                                            //key={this.state.ActivityRateGroup}
                                            label='Select Warehouse'
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row Dashboard-card-col" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.VehicleRegNoDropdownData}
                                            onValueSelect={this.onSelectVehicle}
                                            AutocompleteOnChange={this.VehicleAutoComplete}
                                            aPICallRequired={true}
                                            defaultValue={this.state.VehicleRegNo}
                                            PrefixMinLenght={0}
                                            key={this.state.VehicleRegNo}
                                            label={t('InboundDetails.Vehicle_Reg_No')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.LoadingPointDropdownData}
                                            defaultValue={this.state.LoadingPoint}
                                            onValueSelect={this.onSelectLoadingPoint}
                                            AutocompleteOnChange={this.LoadingPointAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.LoadingPoint}
                                            label={t('DeliveryCreation.Loading_Point')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TokenNumberDropdownData}
                                            defaultValue={this.state.TokenNumber}
                                            onValueSelect={this.onSelectTokenNumber}
                                            AutocompleteOnChange={this.TokenNumberAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TokenNumber}
                                            label={t('DeliveryCreation.Token_Number')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row Dashboard-card-col" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.DockDropdownData}
                                            onValueSelect={this.onSelectDocks}
                                            AutocompleteOnChange={this.DocksAutoComplete}
                                            aPICallRequired={true}
                                            defaultValue={this.state.DockName}
                                            PrefixMinLenght={0}
                                            key={this.state.DockName}
                                            label={t('InboundDetails.Dock')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={18}>
                                    <Button onClick={() => this.GetDashBoard_on_Search()}>
                                        Search
                                        <SearchOutlined />
                                    </Button>
                                </Col>
                            </Row>
                        </Card>
                        <Card>
                            <Row>
                                <Col span={24} className='Table_Scroll'>
                                    <table className='mytableOutbound Table_Scroll'>
                                        <thead>
                                            <tr>
                                                <th><img className="width-20" src={docking} alt="Dock" /> Dock</th>
                                                <th><img className="width-25" src={vehicle1} alt="Vehicle" /> Vehicle</th>
                                                <th><img className="width-25" src={Loading_Point} alt="Loading Point" /> Loading Point</th>
                                                <th><img className="width-25" src={Loading_Point} alt="Token Number" /> Token Number</th>
                                                <th><img className="width-25" src={VType} alt="Type" /> Type</th>
                                                {/* <th><img className="width-20" src={freight_company} alt="Freight Company" /> Freight Company</th> */}
                                                {/* <th><img className="width-25" src={company_id} alt="Reference No" /> Reference No.</th> */}
                                                <th><img className="width-25" src={driver_number} alt="Contact No" /> Contact No.</th>
                                                <th><img className="width-25" src={gate_in} alt=" Gate In" /> Gate In</th>
                                                <th><img className="width-25" src={waiting_time} alt="Waiting" /> Waiting(hrs)</th>
                                                <th><img className="width-25" src={Docking} alt="Docking" /> Docking(hrs)</th>
                                                <th><img className="width-25" src={gate_out} alt="Gate Out" /> Gate Out</th>
                                                <th><img className="width-25" src={vehicle} alt="Weight" /> Pre / Post Load Weight (Tons)</th>
                                                <th><img className="width-25" src={Picking_Status} alt="Status" /> Picking Status</th>
                                                <th><img className="width-25" src={Status} alt="Status" /> Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                TableData.length ? TableData.map((td: any, index: any) =>
                                                    <tr className='splitTable1' key={index}>
                                                        <td><div className='divBorder ng-binding'>{td.Dock}</div></td>
                                                        <td><div className='divBorder ng-binding'>{td.Vehicle}</div></td>
                                                        <td><div className='divBorder ng-binding'>{td.LoadingPoint}</div></td>
                                                        <td><div className='divBorder ng-binding'>{td.TokenNumber}</div></td>
                                                        <td><div className='divBorder ng-binding'>{td.Type}</div> </td>
                                                        {/* <td><div className='divBorder ng-binding'>{td.FreightCompany}</div></td> */}
                                                        {/* <td><div className='divBorder ng-binding'><Popover content={td.StoreRefNos} title="Reference Numbers">{td.OBDCount}</Popover></div></td> */}
                                                        <td><div className='divBorder ng-binding'>{td.Contact}</div></td>
                                                        <td><div className='divBorder ng-binding'>{td.GateIn}</div></td>
                                                        <td><div className='divBorder ng-binding'>{td.Waiting}</div></td>
                                                        <td><div className='divBorder ng-binding'>{td.Docking}</div></td>
                                                        <td><div className='divBorder ng-binding'>{td.GateOut}</div></td>
                                                        <td><div className='divBorder ng-binding'>{td.VehicleWeight}</div></td>
                                                        <td><div className={`divBorder ng-binding${td.LoadingStatus === "Ready for Loading" ? 'progress-bar stripes In-Progress' : ''}`}>{td.LoadingStatus}</div></td>
                                                        {/* ${typeof parseFloat(td.LoadingStatus) === "number" ? 'In-Progress' : typeof parseFloat(td.LoadingStatus) === "number" ? 'Waiting' : ""*/}
                                                        <td>
                                                            <div
                                                                className={`${'divBorder progress-bar stripes ng-binding'} 
                                                                ${td.Status === "Gate Out Pending" ? 'Waiting'
                                                                        : td.Status === "Vehicle Docked" ? 'Docked'
                                                                            : td.Status === "Gate In Done" ? 'Completed'
                                                                                : td.Status === "Gate Out Done" ? 'In-Progress'
                                                                                    : ''} `
                                                                }>
                                                                {td.Status}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )
                                                    :
                                                    <></>
                                            }
                                            {TableData1.length ? TableData1.map((td: any, index: any) =>
                                                <tr className='splitTable2' key={index}>
                                                    <td><div className='divBorder ng-binding'>{td.Dock}</div></td>
                                                    <td><div className='divBorder ng-binding'>{td.Vehicle}</div></td>
                                                    <td><div className='divBorder ng-binding'>{td.LoadingPoint}</div></td>
                                                    <td><div className='divBorder ng-binding'>{td.Type}</div> </td>
                                                    <td><div className='divBorder ng-binding'>{td.FreightCompany}</div></td>
                                                    <td><div className='divBorder ng-binding'>{td.RefNo}</div></td>
                                                    <td><div className='divBorder ng-binding'>{td.Contact}</div></td>
                                                    <td><div className='divBorder ng-binding'>{td.GateIn}</div></td>
                                                    <td><div className='divBorder ng-binding'>{td.waitinghrs}</div></td>
                                                    <td><div className='divBorder ng-binding'>{td.Docking}</div></td>
                                                    <td>
                                                        <div
                                                            className={`${'divBorder progress-bar stripes ng-binding'} 
                                                            ${td.Status === "Gate Out Done" ? 'Waiting'
                                                                    : td.Status === "Vehicle  Docked" ? 'Docked'
                                                                        : td.Status === "Gate In Done" ? 'Completed'
                                                                            : td.Status === "Unloading In-Progress" ? 'In-Progress'
                                                                                : ''} `
                                                            }>
                                                            {td.Status}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ) : <></>}
                                        </tbody>
                                    </table>
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}

export default withTranslation()(VehicleDashboard);