import { Card, Col, Row } from "antd";
import { observer } from "mobx-react";
import { Component } from "react";
import { ComposedChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area } from "recharts";
import { Service } from "../../../common/axiosSetup";
import { LoginStoreCreation } from "../Login/LoginStore.store";
import { UserInfoEntity } from "../Login/LoginUtils";
import { LoadDashBoardStoreCreation } from "./DashboardStore.store";
import { LoadDashBoardServiceEntityObj, } from "./DashboardUtils";

interface ITariffCreation {
  WarehouseID: number;
  Name: string,
  LoadDashBoardINBHour: any,
  LoadDashBoardOBDHour: any
}
@observer
class HourlyDashBoard extends Component<any, ITariffCreation>{
  Service: Service;
  UserInfo: UserInfoEntity;
  constructor(props: any) {
    super(props);
    this.Service = new Service();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.state = {
      WarehouseID: 0,
      Name: "",
      LoadDashBoardINBHour: [],
      LoadDashBoardOBDHour: []
    };
  }
  componentDidMount = async() => {
    // let LoadDashBoardServiceEntityObj: LoadDashBoardServiceEntityObj = {
    //   warehouseid: this.state.WarehouseID,
    // };
    // const res: any = await LoadDashBoardStoreCreation.LoadGenericrDataStore(LoadDashBoardServiceEntityObj);
    // this.setState({ LoadDashBoardINBHour: res.Table4, LoadDashBoardOBDHour: res.Table5 })
  };
  render() {
    // const { LoadDashBoardINBHour, LoadDashBoardOBDHour } = this.state;
    const { LoadDashBoardINBHour, LoadDashBoardOBDHour } = LoadDashBoardStoreCreation;
    return (
      <div className="App">
        <Row>
          <Col style={{ width: "100%" }}>
            <Card title="Inward" className="BarChart">
              <ResponsiveContainer width="100%" aspect={4}>
                <ComposedChart
                  width={430}
                  height={200}
                  data={LoadDashBoardINBHour}
                  margin={{
                    top: 5,
                    // right: 10,
                    bottom: 20,
                    // left: -20
                  }}
                >
                  <CartesianGrid stroke="#f5f5f5" />
                  <XAxis dataKey="DayInTIME"/>
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  {/* <Bar dataKey="ShipmentReceived" name="Shipment Received" barSize={22} fill="#22BB93" /> */}
                  <Bar dataKey="GRNDone" name="GRN Done" barSize={22} fill="#22BB93" />
                  <Bar dataKey="GRNPending" name="GRN Pending" barSize={22} fill="#55CEAE" />
                  {/* <Bar dataKey="GRNDone" barSize={17} fill="#22BB93" /> */}
                  {/* <Bar dataKey="PalletsReceived" barSize={17} fill="#55CEAE" />
                  <Bar dataKey="PalletPutAway" barSize={17} fill="#94D8C7" />
                  <Bar dataKey="ShipmentReceived" barSize={17} fill="#BFDBD4" /> */}
                </ComposedChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>
        <Row>
          <Col className="LastRowDash">
            <Card title="Outward" className="BarChart">
              <ResponsiveContainer width="100%" aspect={4}>
                <ComposedChart
                  width={430}
                  height={200}
                  data={LoadDashBoardOBDHour}
                >
                  <CartesianGrid stroke="#f5f5f5" />
                  <XAxis dataKey="DayInTIME"/>
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="PickedQty" name="Picked Qty." barSize={22} fill="#3952AA" />
                  <Bar dataKey="PGIComplete" name="PGI Complete" barSize={22} fill="#5669AB" />
                  <Bar dataKey="PGIPending" name="PGI Pending" barSize={22} fill="#7D8AB8" />
                  {/* <Bar dataKey="OrderReleased" barSize={17} fill="#3952AA" />
                  <Bar dataKey="PickedQty" barSize={17} fill="#5669AB" />
                  <Bar dataKey="PackedQty" barSize={17} fill="#7D8AB8" />
                  <Bar dataKey="DispatchQty" barSize={17} fill="#A8AFC8" />
                  <Bar dataKey="PGIComplete" barSize={17} fill="#D0D5E5" /> */}
                </ComposedChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>
      </div>
    );
  }
}
export default HourlyDashBoard;