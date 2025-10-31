import { observer } from 'mobx-react';
import React from 'react';
import 'antd/dist/antd.css';
import { Layout, Row, Col, Table, Button, Card } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { LoginStoreCreation } from './../../General/Login/LoginStore.store';
import { CCBlockedLocation } from './CCBlockedLocationsUtils';
import { GetBlockedLocationStoreCreation } from './CCBlockedLocationsStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { IKeyValueData } from '../FastMovingLocsTransfer/FastMovingLocsTransferUtils';
import { GetBlockedLocations } from './CCBlockedLocationsService.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { pageSizeOptions } from '../../../Auth/Api/Env';
const { Content } = Layout;

@observer
class CCBlockedLocations extends React.Component<any, CCBlockedLocation> {
    Columns: any = [];
    TableData: any = [];
    TableHeader: any = [];
    EntityObject: any = [];
    DropdownServiceobj: DropdownService;
    GetBlockedLocationsobj: GetBlockedLocations;
    CCBlockedLocationsEntityObject: any = [];
    UserInfo: UserInfoEntity;
    LocationEntityObject: any = [];
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new DropdownService();
        this.GetBlockedLocationsobj = new GetBlockedLocations();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            dropdownData: [],
            CycleCountName: '',
            AccountCycleCountName: '',
            Locations: '',
            LocationID: 0,
            Location: '',
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: ''
        }
        this.Columns = [
            { title: 'Location', dataIndex: 'Location' },
            { title: 'CC Activity Time', dataIndex: 'CreatedOn' },
            { title: 'Scanned', dataIndex: 'IsScanned' },
        ];
    }

    LocationsAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ LocationID: 0, Location: '', dropdownData: [] });
        }
        this.LocationEntityObject = {
            "CCM_TRN_CycleCount_ID": Number(this.props.match.params.CCID),
            "AM_MST_Account_ID": this.UserInfo.AccountID,
            "CCM_CNF_AccountCycleCount_ID": Number(this.props.match.params.CCACID),
            "LocationID": this.state.LocationID,
            "prefix":prefix
        }
        const res: any = await this.GetBlockedLocationsobj.GetBlockedLocationsAutoCompleteService(this.LocationEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.Table.length; i++) {
                tempData.push({ key: getData.Table[i].LocationID, value: getData.Table[i].Location })
            }
        }
        this.setState({ ...this.state,...getData[0],dropdownData: tempData, });
    }
    onSelectLocations = (data: IKeyValueData[]) => {
        this.setState({ LocationID: data[0].key, Location: data[0].value, dropdownData:[] , sticky_show:false })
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
    Search = async() => {
        this.CCBlockedLocationsEntityObject = {
            "CCM_TRN_CycleCount_ID": Number(this.props.match.params.CCID),
            "AM_MST_Account_ID": this.UserInfo.AccountID,
            "CCM_CNF_AccountCycleCount_ID": Number(this.props.match.params.CCACID),//this.props.match.params.CCID,
            "LocationID": this.state.LocationID,
            "prefix":""
        }
        var getData: any = await GetBlockedLocationStoreCreation.GetBlockedLocationStore(this.CCBlockedLocationsEntityObject)
        this.setState({ ...this.state, ...getData[0] });
    }
    async componentDidMount() {
        document.title = "FalconWMS - CC Blocked Locations";
        this.CCBlockedLocationsEntityObject = {
            "CCM_TRN_CycleCount_ID": Number(this.props.match.params.CCID),
            "AM_MST_Account_ID": this.UserInfo.AccountID,
            "CCM_CNF_AccountCycleCount_ID": Number(this.props.match.params.CCACID),//this.props.match.params.CCID,
            "LocationID": this.state.LocationID,
            "prefix": ""
        }
        var getData: any = await GetBlockedLocationStoreCreation.GetBlockedLocationStore(this.CCBlockedLocationsEntityObject)
        this.setState({ ...this.state, ...getData[0] });
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value })
    }

    public render() {
        const { BlockedLocations } = GetBlockedLocationStoreCreation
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
                                        sendData={this.getDataFromSticky}
                                        key={this.state.sticky_title}
                                    />
                                    :
                                    <></>
                            }
                        </>
                        <Card>
                        <Row gutter={24}>
                            <Col className="gutter-row" span={6}>
                                <span className="font_weight_500"><b>Cycle Count</b>:{this.state.CycleCountName}</span>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <span className="font_weight_500"><b>Cycle Count Name </b>:{this.state.AccountCycleCountName}</span>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.dropdownData}
                                        onValueSelect={this.onSelectLocations}
                                        defaultValue={this.state.Location}
                                        AutocompleteOnChange={this.LocationsAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.Location}
                                        label='Locations'
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row button-alignment" span={6}>
                                <Button onClick={() => this.Search()} >Search <SearchOutlined /></Button>
                            </Col>
                        </Row>
                        <Row>
                            <Col span={24}>
                                <Table
                                    rowKey="AccountID"
                                    columns={this.Columns}
                                    className="table-striped-rows"
                                    dataSource={BlockedLocations}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: BlockedLocations !== undefined ? BlockedLocations.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}

export default CCBlockedLocations
