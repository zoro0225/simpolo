import QRCode from "react-qr-code";

function QRCodeComponent(props: any) {

  var size = props.size === undefined || props.size === null ? 100 : props.size

  return <QRCode value={props.code} size={size} />;
};

export default QRCodeComponent;