//import React from "react";
import { Link } from "react-router-dom";
import withBreadcrumbs from "react-router-breadcrumbs-hoc";
import { HomeOutlined, CaretRightOutlined, } from '@ant-design/icons';

const specificMappings = {
  "POList": "PO List",
  "SOList": "SO List",
  "PODetailsInfo": "PO Details Info",
  "CCBlockedLocations": "CC Blocked Locations",
  "RTReport": "RTReport",
  "MGroupMaster": "MGroup Master",
  "ReleaseOutboundSKU": "Release Outbound SKU",
  "IBSummaryReport": "IB Summary Report",
  "GRNPending": "GRN Pending",
  "IDocFailedList": "IDoc Failed List",
  "SOCancelInfo": "SO Cancel Info",
  "ManualOBDRelease": "Manual OBD Release",
  "WOComponent": "WO Component",
  "VNAReports": "VNA Reports",
  "VNA": "VNA",
  "VNAInfo": "VNA Info",
  "VNABinAllocation": "VNA Bin Allocation",
  "WHStockInfoReport": "WH Stock Info Report",
  "TPL": "TPL",
  "GSTInvoiceGeneration": "GST Invoice Generation",
  "TransferOutboundSKU": "Transfer Outbound SKU",
  "SKUMapping": "SKU Mapping",
  "GroupOBD": "Group OBD",
  "GroupOBDList": "Group OBD List",
  "GroupOBDCreation": "Group OBD Creation",
  "IDocList":"IDoc List",
  "OBDLoadPointMapping":"OBD Load Point Mapping",
  "GroupOBDPendingList" : "Group OBD Pending List",
  "GroupOBDTokenWiseList" : "Group OBD Token Wise List"
};

const addSpaceToCapitalLetters = (str) => {
  const text = str.props.children;
  if (specificMappings.hasOwnProperty(text)) {
    return specificMappings[text];
  }
  return text.replace(/([A-Z])/g, ' $1').trim();
};

const Breadcrumbs = ({ breadcrumbs }) => (
  <>
    <div className="breadcrumbs NavBar">
      <HomeOutlined />
      {
        breadcrumbs.map(({ breadcrumb, match }, index) => (
          <div className="breadcrumb_block" key={match.url}>
            {
              match.url === "/" ?
                <>
                  <Link to={match.url || ""}>{isNaN(parseInt(breadcrumb.props.children)) === false ? "" : breadcrumb}</Link>
                </>
                :
                <>{isNaN(parseInt(breadcrumb.props.children)) === false ? "" : addSpaceToCapitalLetters(breadcrumb)}</>
            }
            {/* <Link to={match.url || ""}>{isNaN(parseInt(breadcrumb.props.children)) === false ? "" : breadcrumb}</Link> */}
            {isNaN(parseInt(breadcrumb.props.children)) === false ? "" : index < breadcrumbs.length - 1 && <CaretRightOutlined />}
          </div>
        ))}
    </div>
  </>
);

export default withBreadcrumbs()(Breadcrumbs);